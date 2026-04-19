const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Complaint = require('./Complaint');

const Comment = sequelize.define('Comment', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  admin_remark: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'comments',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

// Relationships
Complaint.hasMany(Comment, { foreignKey: 'complaint_id', onDelete: 'CASCADE' });
Comment.belongsTo(Complaint, { foreignKey: 'complaint_id' });

module.exports = Comment;
