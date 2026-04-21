const Complaint = require('../models/Complaint');
const Comment = require('../models/Comment');

// --- Student Controllers ---

exports.createComplaint = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;
        // The file path will be in req.file.path if multer is used, otherwise handled differently
        const image = req.file ? req.file.filename : null;
        
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const complaintData = {
            title,
            description,
            category,
            priority: priority || 'Medium',
            image,
            user_id: req.user.id
        };
        console.log("Creating complaint with data:", complaintData);
        const complaint = await Complaint.create(complaintData);

        res.status(201).json(complaint);
    } catch (error) {
        console.error("Create complaint error:", error);
        res.status(500).json({ message: "Error creating complaint", error: error.message });
    }
};

exports.getStudentComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.findAll({ 
            where: { user_id: req.user.id },
            order: [['created_at', 'DESC']]
        });
        res.status(200).json(complaints);
    } catch (error) {
        res.status(500).json({ message: "Error fetching complaints", error: error.message });
    }
};

exports.updateComplaint = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, category, priority } = req.body;
        
        const complaint = await Complaint.findOne({ where: { id, user_id: req.user.id } });
        
        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found or unauthorized" });
        }
        
        if (complaint.status !== 'Pending') {
            return res.status(400).json({ message: "Can only update pending complaints" });
        }

        await complaint.update({ title, description, category, priority });
        res.status(200).json(complaint);
    } catch (error) {
        res.status(500).json({ message: "Error updating complaint", error: error.message });
    }
};

exports.deleteComplaint = async (req, res) => {
    try {
        const { id } = req.params;
        const complaint = await Complaint.findOne({ where: { id, user_id: req.user.id } });
        
        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found or unauthorized" });
        }
        
        if (complaint.status !== 'Pending') {
            return res.status(400).json({ message: "Can only delete pending complaints" });
        }

        await complaint.destroy();
        res.status(200).json({ message: "Complaint deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting complaint", error: error.message });
    }
};

// --- Admin Controllers ---

exports.getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.findAll({
            include: [{ model: Comment }],
            order: [['created_at', 'DESC']]
        });
        res.status(200).json(complaints);
    } catch (error) {
        res.status(500).json({ message: "Error fetching complaints", error: error.message });
    }
};

exports.updateComplaintStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, remark } = req.body;

        const complaint = await Complaint.findByPk(id);
        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        await complaint.update({ status });

        if (remark) {
            try {
                await Comment.create({
                    complaint_id: id,
                    admin_remark: remark
                });
            } catch (commentError) {
                console.error("Comment creation failed, but status was updated:", commentError);
                // We don't fail the whole request if only the comment failed, 
                // but we log it.
            }
        }

        res.status(200).json({ message: "Complaint status updated successfully" });
    } catch (error) {
        console.error("Error updating complaint status:", error);
        res.status(500).json({ message: "Error updating complaint status", error: error.message });
    }
};
