import ai from "../configs/ai.js";
import Resume from "../models/Resume.js";

export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required field" });
    }

    const response = await ai.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [
        {
          role: "system",
          content: `You are an expert in resume writing.
          Your task is to enhance the professional summary of a resume. 
          The summary should be 1–2 sentences highlighting key skills, experience, and career objectives.
          Make it compelling and ATS-friendly. 
          Return only the enhanced summary text — no explanations or options.`,
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedSummary = response.choices[0].message.content;

    return res.status(200).json({
      message: "Professional summary enhanced successfully",
      enhancedSummary,
    });
  } catch (error) {
    console.error("Error enhancing professional summary:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// contrillers for enhancwe the job description

export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required field" });
    }

    const response = await ai.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [
        {
          role: "system",
          content: `You are an expert in resume writing.
          Your task is to enhance the job description section of a resume.
          Improve clarity, impact, and readability by emphasizing key responsibilities, achievements,
          and relevant skills. Make it concise, compelling, and ATS-friendly.
          Return only the enhanced job description text — no explanations or extra options.`,
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedJobDescription = response.choices[0].message.content;

    return res.status(200).json({
      message: "Job description enhanced successfully",
      enhancedJobDescription,
    });
  } catch (error) {
    console.error("Error enhancing job description:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

/// conroller to  upload existing resume

export const uploadResume = async (req, res) => {
  try {
    const { resumeText, title } = req.body;
    const userId = req.userId;
    if (!resumeText || !title) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const systemPrompt =
      "You are an expert AI Agent to extract data from the resume";
    const userPrompt = `extract data from this resume: ${resumeText}
    Provide data in following JSON formate with no additional text before or 
    after:
    
    {
    professional_summary:{type:String, default:''},
    skills:[{type:String}],
    personal_info:{
        image:{type:String, default:''},
        full_name:{type:String, default:''},
        profession:{type:String, default:''},
        email:{type:String, default:''},
        phone:{type:String, default:''},
        location:{type:String, default:''},
        linkedin:{type:String, default:''},
        website:{type:String, default:''},
 

},
experience:[
    {
        company:{type:String},
        position:{type:String},
        start_Date:{type:String},
        end_date:{type:String},
        description:{type:String},
        is_current:{type:Boolean},

    }
],
project:[
    {
        company:{type:String},
        position:{type:String},
        description:{type:String},

    }
],
experience:[
    {
        institution:{type:String},
        degree:{type:String},
        field:{type:String},
        graduation_date:{type:String},
        gpa:{type:String},

    }
],}
    `;
    // ✅ Enhance resume content using AI
    const response = await ai.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      response_format: { type: "json_object" },
    });

    const extractedData = response.choices[0].message.content;
    const parsedData = JSON.parse(extractedData);
    const newResume = await Resume.create({ userId, title, ...parsedData });

    // ✅ Return success response
    return res.status(200).json({
      resumeId: newResume._id,
    });
  } catch (error) {
    console.error("Error enhancing resume:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
