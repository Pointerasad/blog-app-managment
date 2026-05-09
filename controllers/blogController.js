// const blogModel = require("../models/blogModel");
// const { ObjectId } = require('mongodb');

// exports.createBlog = async(req, res) =>{
//     try{
    
//         const {title,img,content,authorName,tag} = req.body;

    

//         let data = await blogModel.create({
//           title,
//           img,
//           content,
//           authorName,
//           tag,
          
//         });

//         res.status(200).json({
//                 success: true,
//                 message: "Blog created successfully",
//                 data,
//             });

//     } catch (error){
//           res.status(500).json({
//                 success: false,
//                 error: error.toString(),
//                 message: "Something went wrong",
//           });
//     }
// }

// exports.allBlog = async(req, res) => {
//     try{

//         let page_no = Number(req.params.page_no);
//         let per_page=Number(req.params.per_page);

      

//         let skipRow = (page_no-1) * per_page;
//         let sortStage= {createdAt: -1}


//         let faceStage ={
//             $facet: {
//                 totalCount: [{$count: "count"}],
//                 blogs: [
//                     {$sort: sortStage},
//                     {$skip: skipRow},
//                     {$limit: per_page},
//                 ]
//             }
//         }

//         let blogs = await productModel.aggregate([faceStage]);

//         res.status(200).json({
//             success: true,
//             message: "blogs fetched successfully",
//             data: products[0],
//         })

//     }catch(error){
//          res.status(500).json({
//                 success: false,
//                 error: error.toString(),
//                 message: "Something went wrong",
//           });
//     }
// }

// exports.singleBlog = async(req, res) =>{
//     try{
//         const _id = req.headers._id;
        
//         let matchStage = {
//             $match: { _id: id},
//         };

      
//       let data = await productModel.aggregate([matchStage])
//       res.status(200).json({
//         success: true,
//         message: "blogs fetch successfully",
//         data,
//       });

//     }catch(error){
//          res.status(500).json({
//                 success: false,
//                 error: error.toString(),
//                 message: "Something went wrong",
//           });
//     }
// }

// exports.updateBlog = async(req, res) =>{
     
//     try{
//      const id = new ObjectId(req.params.id);
//     const {
//         title,
//         img,
//         content,
//         authorName,
//         tag,
//     } = req.body;
      
//     let data = await productModel.findByIdAndUpdate(
//         id,
//         {title,
//         img,
//         content,
//         authorName,
//         tag,},
//         {new: true});

//         res.status(200).json({
//             success: true,
//             message: "blogs updated successfully",
//             data,
//         });

//     }catch(error){
//        res.status(500).json({
//                 success: false,
//                 error: error.toString(),
//                 message: "Something went wrong",
//           });
//     }
// }

// exports.deleteBlog = async(req, res) =>{
     
//     try{
//      const _id = req.headers._id;

//     let data = await blogModel.findByIdAndDelete(_id);

//         res.status(200).json({
//             success: true,
//             message: "blogs deleted successfully",
//             data,
//         });

//     }catch(error){
//        res.status(500).json({
//                 success: false,
//                 error: error.toString(),
//                 message: "Something went wrong",
//           });
//     }
// }