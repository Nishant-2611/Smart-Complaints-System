const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const multer = require('multer');

// Setup multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
});
const upload = multer({ storage: storage });

// Student Routes
router.post('/', verifyToken, upload.single('image'), complaintController.createComplaint);
router.get('/', verifyToken, complaintController.getStudentComplaints);
router.put('/:id', verifyToken, complaintController.updateComplaint);
router.delete('/:id', verifyToken, complaintController.deleteComplaint);

// Admin Routes (Can be prefixed with /admin in server.js)
router.get('/complaints', [verifyToken, isAdmin], complaintController.getAllComplaints);
router.put('/update-status/:id', [verifyToken, isAdmin], complaintController.updateComplaintStatus);

module.exports = router;
