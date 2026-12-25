import mongoose from "mongoose";

export const connectDB = async ()=>{
    try {
        await mongoose.connect("mongodb://0.0.0.0/insta-clone");
        console.log("mongodb connected");
    } catch (error) {
        console.log("error in connecting db",error);
    }
};