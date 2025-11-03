// create resume

import imagekit from "../configs/imagekit.js";
import Resume from "../models/Resume.js";
import fs from "fs";

export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;
    const newResume = await Resume.create({ userId, title });

    return res
      .status(201)
      .json({ message: "resume created ", resume: newResume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//delete the resume


export const deleteResume = async (req, res) => {
  try {
     const userId = req.userId;
    const { resumeId } = req.params;
    await Resume.findOneAndDelete({ userId, _id: resumeId });
    return res.status(201).json({ message: "resume Deleted " });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//get User resume by id

export const getResumeById = async (req, res) => {
  try {
     const userId = req.userId;
    const { resumeId } = req.params;

    const resume = await Resume.findOne({ userId, _id: resumeId });
    if (!resume) {
      return res.status(404).json({ message: "resume not found" });
    }
    resume._v = undefined;
    resume.created_at = undefined;
    resume.updated_at = undefined;
    return res.status(201).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//get resume by id public

export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const resume = await Resume.findOne({ _id: resumeId, public: true });

    if (!resume) {
      return res.status(404).json({ message: "resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


// updateing the resume

export const updateResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, resumeData, removeBackground } = req.body;
    const image = req.file;

    let resumeDataCopy;
    if(typeof resumeData==='string'){
      resumeDataCopy= await JSON.parse(resumeData)
    }
    else{
      resumeDataCopy= structuredClone(resumeData)
    }

    // ✅ Handle image upload
    if (image) {
      const imageBufferData = fs.createReadStream(image.path);
      const response = await imagekit.files.upload({
        file: imageBufferData,
        fileName: "resume.png",
        folder: "user-resumes",
        transformation: {
          pre:
            "w-300, h-300,fo-face,z-0.75" +
            (removeBackground ? ",e-bgremove" : ""),
        },
      });
      resumeDataCopy.personal_info.image = response.url;
    }

    // ✅ Use findOneAndUpdate instead of findByIdAndUpdate
    // ✅ Add await and .lean() to get a plain object
    const resume = await Resume.findOneAndUpdate(
      { userId, _id: resumeId },
      resumeDataCopy,
      { new: true }
    ).lean();

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ message: "Saved successfully", resume });
  } catch (error) {
    console.error("Update Resume Error:", error);
    return res.status(400).json({ message: error.message });
  }
};
