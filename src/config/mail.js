import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host:"email",
    service:"gmail",
    auth:{
        user:,
        pass:,
    },
});
export const sendEmail = async(to,subject,html)=>{
    return await transporter.sendEmail({
        from:,
        to,
        subject,
        html,
    });
};