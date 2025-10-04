import About from '../models/About.js';
export const getAbout = async (req, res) => {
  const about = await About.findOne();
  res.json(about);
};
export const upsertAbout = async (req, res) => {
  let about = await About.findOne();
  if (about) {
    Object.assign(about, req.body);
    await about.save();
  } else {
    about = new About(req.body);
    await about.save();
  }
  res.json(about);
};
