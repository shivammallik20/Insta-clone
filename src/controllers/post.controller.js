import {sendFiles} from "../config/imagekit.js";
import PostModel from "../models/post.model.js";

export const createPostController = async (req,res)=>{
    try {

        let{caption,location}=req.body;
        let user = req.user;
        let media = req.files;


        if(!media)
            return res.status(400).json({
        message:"At least one files is required",
        success:false,
    });

    let uploadImgs =await Promise.all(
        media.map(async(val)=>{
            return await sendFiles(val.buffer,val.originalname);
        })
    );
    console.log('uploads',uploadImgs);

    let newPost = await PostModel.create({
        user_id:user._id,
        caption,
        location,
        images:uploadedImages.map((val)=>val.url),
    });

    user.post.push(newPost._id);
    await user.save();

    return res.status(201).json({
        success:true,
        message:"Post created",
        data:newPost,
    });
    } catch (error) {
       console.log("post api",error);
       return res.status(500).json({
        message:"Internal server error",
        success:false,
       });
    }
};

const updatePostController =async(req,res)=>{
    try {
        
        let post = req.param.postId;

        let {caption,location}=req.body;

        let user = req.user;

        let media = req.files;

        let uploadImgs = null;

        if(!media)
            uploadImgs= await Promise.all(
        media.map(async(val)=>{
            return await sendFiles(val.buffer,val.originalname);
        })
    );

    let uploadPost = null;

    if(uploadImgs){
        uploadPost = await PostModel.findByIdAndUpdate(postId,{
            user_id:user._id,
            caption,
            location,
            images: uplaodedImgs.map((val) => val.url),
        });
    }else {
      updatedPost = await PostModel.findByIdAndUpdate(postId, {
        user_id: user._id,
        caption,
        location,
      });
    }

    user.posts.push(newPost_id);
    await user.save();
    return res.status(201).json({
        success:true,
        message:"Post created",
        data:newPost,
    });
    } catch (error) {
        console.log("post api",error);
        return res.status(500).json({
            success:false,
            message:"Internal server error",
        });
    }
};

export const getAllPostController =async (req,res)=>{
    try {
       let allPost = await PostModel.find();
       
       return res.status(200).json({
        success:true,
        message:"All post fetched",
        data:allPost,
       });
    } catch (error) {
       return res.status(500).json({
        success:false,
        message:"Internal server error",
       });
    }
};

export const getSingalePostController =async(req,res)=>{
   
    try {
        
        let postId = req.param.postId;

        let post = await PostModel.findById(postId);

        if(!postIs)
            return res.status(404).json({
        message:"Post not found",
        success:false,
    });

    return res.status(200).json({
        message:"Post fetched",
        data:post,
    });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal server error",
        });
    }
};