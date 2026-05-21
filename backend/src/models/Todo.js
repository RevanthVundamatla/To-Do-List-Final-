import mongoose from 'mongoose';
const todoSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
  title:{type:String,required:true}, completed:{type:Boolean,default:false,index:true}
},{timestamps:true});
todoSchema.index({user:1, createdAt:-1});
export default mongoose.model('Todo', todoSchema);
