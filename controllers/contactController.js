const Contact = require('../models/Contact');

// @desc    Create contact message
// @route   POST /api/contact
// @access  Public
const createContactMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;

  const contact = await Contact.create({
    name,
    email,
    subject,
    message
  });

  res.status(201).json({
    success: true,
    message: 'Contact message submitted successfully',
    data: contact
  });
};

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private/Admin or Editor
const getContactMessages = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const total = await Contact.countDocuments();

  const messages = await Contact.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: messages.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: messages
  });
};

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
// @access  Private/Admin
const deleteContactMessage = async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error('Contact message not found');
  }

  await contact.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Contact message deleted successfully'
  });
};

module.exports = {
  createContactMessage,
  getContactMessages,
  deleteContactMessage
};