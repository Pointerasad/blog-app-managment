
const userRegisterModel = require("../models/userRegisterModel");
const { EncodeToken } = require("../utility/tokenHelper");
const bcrypt = require("bcrypt");

let options= {
    maxAge: process.env.Cookie_Expire_Time,
    httpOnly: true,
    sameSite: "none",
    secure: true,
};

exports.register = async (req, res) =>{

    try{
       
        const {email , password, name, phoneNumber} = req.body;
        const ifUser = await userRegisterModel.find({email});

        if(ifUser.length>0){
                return res.status(200).json({
                  success: false,
                  message: "Email already registered."});
        }

        let user = await userRegisterModel.create({email,password,name,phoneNumber});
        res.status(200).json({
            success: true,
            message: "user registration successfully",
        })

    } catch (error){
      res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong",
      });

    }

};

exports.login = async (req, res) =>{
    try{
         const {email , password} = req.body;
        const user = await userRegisterModel.findOne({email});

        if(!user)
           return res.status(200).json({
                  success: false,
                  message: "Invalid email or password"});
        
        const isMatch = await bcrypt.compare(password, user.password);
        
        if(!isMatch)
            return res.status(200).json({
                  success: false,
                  message: "Invalid email or password"});

        if(isMatch){
            let token = EncodeToken(user.email,user._id.toString());
            //set cookie
            res.cookie("u_token",token, options);
            res.status(200).json({
                  success: true,
                  message: "Login successful",
                  user: {
                       id: user._id,
                       email: user.email,
                       name: user.name,
                       phoneNumber: user.phoneNumber,
                  },
                  token: token,
                });
        }
 
         
    }catch(error){
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong",
       });
    }
}

exports.logout = async(req, res) =>{
    try{
         res.clearCookie("u_token");
         res.status(200).json({
            success: true,
            message: "Logout success!",
         });
    }catch(error){
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong",
       });
    }
}

exports.update = async (req, res) =>{
 try{
       
        const {email ,password, name, phoneNumber} = req.body;
        const _id = req.headers._id;
        
        let updateData = {email};
        const user = await userRegisterModel.findOne({ email, _id});

        if(!user)
            return res.status(200).json({success: false, message: "Invalid email." })

        if(password){
            const hashedPassword = await bcrypt.hash(password,10);
            updateData.password = hashedPassword;
        }


        //update user
        const updatedUser = await userRegisterModel.findByIdAndUpdate(_id,{name,phoneNumber,updateData}, {
            new: true,
        });
       
        let token = EncodeToken(updatedUser?.email, updatedUser?._id.toString());
        // set cookie
        res.cookie("u_token",token, options)

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            user: {
                email: updatedUser.email,
            }
        });

    }catch(error){
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong",
       });
    }
}