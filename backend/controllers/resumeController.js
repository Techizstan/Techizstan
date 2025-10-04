import Resume from '../models/Resume.js';
export const getResume = async (req, res) => {
  const resume = await Resume.findOne();
  res.json(resume);
};
export const upsertResume = async (req, res) => {
  let resume = await Resume.findOne();
  if (resume) {
    Object.assign(resume, req.body);
    await resume.save();
  } else {
    resume = new Resume(req.body);
    await resume.save();
  }
  res.json(resume);
};
