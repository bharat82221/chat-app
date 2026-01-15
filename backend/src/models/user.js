import mongoose, { mongo } from "mongoose";
import bcrypt from 'bcryptjs'

const user_schema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        minlength:8,
        required:true
    },
    profilepic:{
        type:String,
        default:""
    },
    isonboarded:{
        type:Boolean,
        default:false
    },
    location:{
        type:String,
        default:""
    },
    nationality:{
        type:String,
        default:"",
    },
    language:{
        type:String,
        default:"English"
    },
    bio:{
        type:String,
        default:""
    },
    friends:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }]
}, { timestamps: true })

const hash_pw = async function (next){
    if(!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password,salt);
        next();
    } catch (error) {
        console.log("password not hashed correctly",error);
        next(error);
    }
}
user_schema.pre('save',hash_pw)

user_schema.methods.match_password = async function(entered_password){
    return await bcrypt.compare(entered_password,this.password);
}

const user_model = mongoose.model('User',user_schema)

export default user_model