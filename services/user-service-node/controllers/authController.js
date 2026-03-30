// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// //register part
// exports.register = async(req,res)=>{
//   try{

//     const {name,email,password,role} = req.body;
//     console.log("Received full request body:", req.body);
//     console.log("Received role:", role);

//     const userExists = await User.findOne({email});    //findOne method from mongoose

//     if(userExists){
//       return res.status(400).json({message:"User already exists"});
//     }

//     const hashedPassword = await bcrypt.hash(password,10);

//     const user = new User({    //from model page
//       name,
//       email,
//       password:hashedPassword,
//       role: role || "user" // default to "user" if role is not provided
//     });

//     console.log("Saving user with role:", user.role);
//     await user.save();        //saving user to db

//     res.status(201).json({
//       message:"User registered successfully",
//       user: {
//         id: user._id,
//         role: user.role
//       }
//     });

//   }catch(error){
//     res.status(500).json(error.message);
//   }
// };

// //login part
// exports.login = async(req,res)=>{
//   try{

//     const {email,password} = req.body;

//     const user = await User.findOne({email});

//     if(!user){
//       return res.status(400).json({message:"Invalid credentials"});
//     }

//     const isMatch = await bcrypt.compare(password,user.password);

//     if(!isMatch){
//       return res.status(400).json({message:"Invalid credentials"});
//     }

//   //   const token = jwt.sign(
//   //   {id:user._id, role:user.role},
//   //   process.env.JWT_SECRET,
//   //   {expiresIn:"1d"}
//   //  );
//        const token = jwt.sign(
//       {id:user._id, role:user.role},
//        process.env.JWT_SECRET,
//        {expiresIn:"1d"}
//        );

//     res.json({
//       token,
//       role: user.role,
//       user:{
//         id:user._id,
//         name:user.name,
//         email:user.email
//       }
//     });

//   }catch(error){
//     res.status(500).json(error.message);
//   }
// };

// exports.getProfile = async(req,res)=>{

//     try{

//         const user = await User.findById(req.user.id).select("-password");

//         res.json(user);

//     }catch(error){
//         res.status(500).json(error.message);
//     }

// };

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// simple email regex
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// ================= REGISTER =================
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // 🔥 VALIDATION
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    await user.save();

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔥 VALIDATION
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      role: user.role,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// ================= PROFILE =================
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
};
// ================= GET ALL USERS =================
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// ================= GET SINGLE USER =================
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// ================= UPDATE USER =================
exports.updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    // validation
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// ================= DELETE USER =================
exports.deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};