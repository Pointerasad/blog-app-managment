
// const userRegisterModel = require("../models/userRegisterModel");
// const { EncodeToken } = require("../utility/tokenHelper");
// const bcrypt = require("bcrypt");

// let options= {
//     maxAge: process.env.Cookie_Expire_Time,
//     httpOnly: true,
//     sameSite: "none",
//     secure: true,
// };

// exports.register = async (req, res) =>{

//     try{
       
//         const {email , password, name, phoneNumber} = req.body;
//         const ifUser = await userRegisterModel.find({email});

//         if(ifUser.length>0){
//                 return res.status(200).json({
//                   success: false,
//                   message: "Email already registered."});
//         }

//         let user = await userRegisterModel.create({email,password,name,phoneNumber});
//         res.status(200).json({
//             success: true,
//             message: "user registration successfully",
//         })

//     } catch (error){
//       res.status(500).json({
//             success: false,
//             error: error.toString(),
//             message: "Something went wrong",
//       });

//     }

// };

// exports.login = async (req, res) =>{
//     try{
//          const {email , password} = req.body;
//         const user = await userRegisterModel.findOne({email});

//         if(!user)
//            return res.status(200).json({
//                   success: false,
//                   message: "Invalid email or password"});
        
//         const isMatch = await bcrypt.compare(password, user.password);
        
//         if(!isMatch)
//             return res.status(200).json({
//                   success: false,
//                   message: "Invalid email or password"});

//         if(isMatch){
//             let token = EncodeToken(user.email,user._id.toString());
//             //set cookie
//             res.cookie("u_token",token, options);
//             res.status(200).json({
//                   success: true,
//                   message: "Login successful",
//                   user: {
//                        id: user._id,
//                        email: user.email,
//                        name: user.name,
//                        phoneNumber: user.phoneNumber,
//                   },
//                   token: token,
//                 });
//         }
 
         
//     }catch(error){
//         res.status(500).json({
//             success: false,
//             error: error.toString(),
//             message: "Something went wrong",
//        });
//     }
// }

// exports.logout = async(req, res) =>{
//     try{
//          res.clearCookie("u_token");
//          res.status(200).json({
//             success: true,
//             message: "Logout success!",
//          });
//     }catch(error){
//         res.status(500).json({
//             success: false,
//             error: error.toString(),
//             message: "Something went wrong",
//        });
//     }
// }

// exports.update = async (req, res) =>{
//  try{
       
//         const {email ,password, name, phoneNumber} = req.body;
//         const _id = req.headers._id;
        
//         let updateData = {email};
//         const user = await userRegisterModel.findOne({ email, _id});

//         if(!user)
//             return res.status(200).json({success: false, message: "Invalid email." })

//         if(password){
//             const hashedPassword = await bcrypt.hash(password,10);
//             updateData.password = hashedPassword;
//         }


//         //update user
//         const updatedUser = await userRegisterModel.findByIdAndUpdate(_id,{name,phoneNumber,updateData}, {
//             new: true,
//         });
       
//         let token = EncodeToken(updatedUser?.email, updatedUser?._id.toString());
//         // set cookie
//         res.cookie("u_token",token, options)

//         res.status(200).json({
//             success: true,
//             message: "User updated successfully",
//             user: {
//                 email: updatedUser.email,
//             }
//         });

//     }catch(error){
//         res.status(500).json({
//             success: false,
//             error: error.toString(),
//             message: "Something went wrong",
//        });
//     }
// }


const User = require('../models/User.js');
const News = require('../models/News.js');

const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');

  res.status(200).json({
    success: true,
    data: user
  });
};

const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name || user.name;
  user.phone = req.body.phone !== undefined ? req.body.phone : user.phone;
  user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;

  if (req.file) {
    user.image = `/uploads/newsImages/${req.file.filename}`;
  }

  if (req.body.password) {
    user.password = req.body.password;
  }

  const updatedUser = await user.save();

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      image: updatedUser.image,
      bio: updatedUser.bio,
      role: updatedUser.role
    }
  });
};

const getDashboardSummary = async (req, res) => {
  const totalNews = await News.countDocuments({ author: req.user._id });
  const publishedNews = await News.countDocuments({
    author: req.user._id,
    status: 'published'
  });
  const draftNews = await News.countDocuments({
    author: req.user._id,
    status: 'draft'
  });

  res.status(200).json({
    success: true,
    data: {
      totalNews,
      publishedNews,
      draftNews
    }
  });
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  getDashboardSummary
};