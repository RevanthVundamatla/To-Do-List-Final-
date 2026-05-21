import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name:{type:String,required:true}, email:{type:String,required:true,unique:true,index:true},
  password:{type:String}, googleId:{type:String,index:true}, authProvider:{type:String,default:'local'},
  isVerified:{type:Boolean,default:false}, premium:{type:Boolean,default:false},
  premiumSince:{type:Date}, todoCountLimit:{type:Number,default:3}
},{timestamps:true});
export default mongoose.model('User', userSchema);
