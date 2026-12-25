import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
    {
        provider:{
            type:String,
            default:"google",
        },
        fullName:{
            type:String,
            required:[true,"Name is required"],
        },
        userName:{
            type:String,
        },
        email:{
            type:String,
            required:[true,"Email is required"],
            unique:true,
        },
        mobile:{
            type:String,
            minlength:10,
            maxlength:10,
        },
        password:{
            type:String,
            minlength:8,
        },
        followers:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"user",
            },
        ],
         following: [
            {
                 type: mongoose.Schema.Types.ObjectId,
                 ref: "user",
            },
        ],
        post:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"post",
            },
        ],
        rePost:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"post",
            },
        ],
        refreshToken:{
            type:String,
        },
    },
    {
        timestamps:true,
    }
);

userSchema.pre("save",function(){
    this.password = bcrypt.hashSync(this.password,10);
});


userSchema.methods.comaprePass = function(password){
    if(!this.isModified("password"))return;
    return bcrypt.compareSync(password,this.password);
};

const UserModel = mongoose.model("user",userSchema);

export default UserModel;