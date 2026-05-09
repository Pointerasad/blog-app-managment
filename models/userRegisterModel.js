// const mongoose = require("mongoose");
// const bcrypt = require("bcrypt");


// const userRegisterSchema = new mongoose.Schema(
//     {
//       email: { type: String, required: true},
//       password: { type: String, required: true},
//       name: { type: String ,required: true},
//       phoneNumber: { type: String,required: true},
   
//     },
//     {
//         timestamps: true,
//         versionKey: false,
//     }

// );


// userRegisterSchema.pre("save",async function(){
//     if(!this.isModified("password")){
//       return;
//     } 
//     this.password = await bcrypt.hash(this.password,10);
// })

// module.exports = mongoose.model("users",userRegisterSchema)
