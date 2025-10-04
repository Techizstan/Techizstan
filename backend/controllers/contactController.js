import Contact from '../models/Contact.js';

// @desc   Submit a contact form message
// @route  POST /api/contact
// @access Public
export const submitContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newSubmission = new Contact({ name, email, message });
    await newSubmission.save();
    res.status(201).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact form submission error:", error);
    res.status(500).json({ message: "Server error, please try again later." });
  }
};

// @desc   Get all contact messages
// @route  GET /api/contact
// @access Private (Admin)
export const getContactMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc   Delete a contact message
// @route  DELETE /api/contact/:id
// @access Private (Admin)
export const deleteContactMessage = async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    await message.deleteOne();
    res.json({ message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
