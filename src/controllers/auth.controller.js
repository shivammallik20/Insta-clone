import UserModel from "../models/user.model.js";
import {genrateToken} from "../utils/token.js";
import dotenv from "dotenv";
dotenv.config();

export const registerUserController =async(req,res)=>{
    try {
        let {fullName,userName,email,password,mobile}=req.body;
        
        if(!userName || !email || !password)
            return res.status(400).json({
        message:"All feild required",
        success:false,
    });

    let isExists =await UserModel.findOne({email});

    if(!isExists)
        return res.status(409).json({
         success:false,
         message:"User already exist",
    });

    let user = await UserModel.create({
        userName,
        fullName,
        password,
        email,
        mobile,
    });

    let accessToken = genrateToken(
        user._id,
        process.env.ACCESS_TOKEN_SECRET,
        "30m"
    );

     let refreshToken = generateToken(
      user._id,
      process.env.REFRESH_TOKEN_SECRET,
      "1h"
    );

    user.refreshToken = refreshToken;
    await user.save();

    res.cooike("accessToken",accessToken,{
        httpOnly:true,
        maxAge:30*60*100,
    });

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        maxAge:7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
        success:true,
        message:"user registed",
        data:user,
    });

    } catch (error) {

        console.log("error in reg", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });

    }
};


export const loginUserController =async(req,res)=>{
    try {
        
        let {email,password}=req.body;
        
        if(!email || !password)
            return res.status(400).json({
               message:"All feilds are required",
               success:false,
        });

        let isExists = await UserModel.findOne({email});

        if(!isExists)
            return res.status(404).json({
             success:false,
             message:"user not found",
        });

        let checkPass = isExists.comparePass(password);

        if(!checkPass)
            return res.status(401).json({
         success:false,
         message:"Invalid credentials"
        });


    let accessToken = generateToken(
      isExists._id,
      process.env.ACCESS_TOKEN_SECRET,
      "30m"
    );

    let refreshToken = generateToken(
      isExists._id,
      process.env.REFRESH_TOKEN_SECRET,
      "1h"
    );

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 30 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "user Logged in",
      success: true,
      data: isExists,
    });

    } catch (error) {
         console.log("error in reg", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });

    }
};

export const logoutController = async(req,res)=>{
    try {
        let user = req.user;

        if(!user)
            return res.status(401).json({
        success:false,
    message:"Unauthorized user",
});
user.refreshToken ="";
await user.save();

res.clearCookies("accessToken");
res.clearCookies("refreshToken");

return res.status(200).json({
    message:"User logout",
    success:true,
});

    } catch (error) {
        console.log("logout", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });

    }
};

export const getCurrentUser = async(req,res)=>{
         try {
    return res.status(200).json({
      success: true,
      message: "login user",
      data: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server errro",
    });
  }
};

export const getAuthUserFromGoogle = async(req,res)=>{
    try {
        let {email} = req.body;

        let isExists = await UserModel.findOne({email});

        console.log("is exists",isExists);

        if(!isExists)
            return res.status(404).json({
          success:false,
          message:"User not found",
        });

    let accessToken = generateToken(
      isExists._id,
      process.env.ACCESS_TOKEN_SECRET,
      "30m"
    );

    let refreshToken = generateToken(
      isExists._id,
      process.env.REFRESH_TOKEN_SECRET,
      "1h"
    );

    isExists.refreshToken = refreshToken;
    isExists.provider = "google";
    await isExists.save();

    res.cookie("accessToken", accessToken);
    res.cookie("refresToken", refreshToken);

    return res.status(200).json({
      success: true,
      mesage: "User logged in",
      data: isExists,
    });

    } catch (error) {
        console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server errro",
    });

    }
};