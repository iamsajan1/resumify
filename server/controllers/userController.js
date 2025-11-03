import User from "../models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Resume from "../models/Resume.js";

const generateToken=(userId)=>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET,{expiresIn:'7d'})
    return token;
}

export const  registerUser=async(req, res)=>{
    try {
        const {name, email, password}=req.body;
        if (!name, !email, !password) {
            return res.status(400).json({message:"missing required field "})
        }
        const user= await User.findOne({email})
        if (user) {
            return res.status(400).json({message:"User Laready exist"})
        }
        const hashPassword = await bcrypt.hash(password, 10)
        const newUser= await User.create({
            name, email, password:hashPassword
        })



        const token= generateToken(newUser._id)
        newUser.password=undefined;
        return res.status(201).json({message:'user created successfully',
             token, user: newUser})
    } catch (error) {
         return res.status(400).json({message:error.message})
    }
}

//Login

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 2️⃣ Verify password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 3️⃣ Generate JWT
    const token = generateToken(user._id);

    // 4️⃣ Hide password in response
    user.password = undefined;

    // 5️⃣ Send response
    return res.status(200).json({
      message: "User logged in successfully",
      token,
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



// get users by id

export const  getUserById=async(req, res)=>{
    try {
        const userId=req.UserId;
        const user= await User.findById(userId)
        if (!user) {
               return res.status(400).json({message:"user Not Found"})
        }
    
        user.password=undefined;
        return res.status(201).json({user})
    } catch (error) {
         return res.status(400).json({message:error.message})
    }
}


//constroller for  user resume 
export const getUserResume = async (req, res) => {
  try {
    const userId = req.userId;
    const resumes = await Resume.find({ userId }).sort({ updatedAt: -1 });
    return res.status(200).json({ resumes });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
