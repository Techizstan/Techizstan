import Certification from '../models/Certification.js';

// @desc   Get all certifications
// @route  GET /api/certifications
// @access Public
export const getCertifications = async (req, res) => {
  console.log("--- GET /api/certifications endpoint hit ---"); // Log when the function is called
  try {
    const items = await Certification.find().sort({ createdAt: -1 });
    console.log(`Found ${items.length} certifications in the database.`); // Log how many items were found
    res.json(items);
  } catch (error) {
    console.error("Error fetching certifications:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc   Create a new certification
// @route  POST /api/certifications
// @access Private (Admin)
export const createCertification = async (req, res) => {
  try {
    const item = new Certification(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    console.error("Error creating certification:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc   Update a certification
// @route  PUT /api/certifications/:id
// @access Private (Admin)
export const updateCertification = async (req, res) => {
  try {
    const item = await Certification.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Certification not found' });
    }
    Object.assign(item, req.body);
    await item.save();
    res.json(item);
  } catch (error) {
    console.error("Error updating certification:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc   Delete a certification
// @route  DELETE /api/certifications/:id
// @access Private (Admin)
export const deleteCertification = async (req, res) => {
  try {
    const item = await Certification.findByIdAndDelete(req.params.id);
     if (!item) {
      return res.status(404).json({ message: 'Certification not found' });
    }
    res.json({ message: 'Deleted' });
  } catch (error) {
    console.error("Error deleting certification:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

