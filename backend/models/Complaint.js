const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

console.log("Loading Complaint Model...");
const Complaint = sequelize.define('Complaint', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  category: {
    type: DataTypes.ENUM('Hostel', 'Academic', 'College', 'Other'),
    allowNull: false,
  },
  priority: {
    type: DataTypes.ENUM('Low', 'Medium', 'High'),
    defaultValue: 'Medium',
  },
  status: {
    type: DataTypes.ENUM('Pending', 'In Progress', 'Resolved', 'Rejected'),
    defaultValue: 'Pending',
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'complaints',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

// Relationships
User.hasMany(Complaint, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Complaint.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Complaint;
