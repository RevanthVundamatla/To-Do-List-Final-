import mongoose from 'mongoose';
const paymentSchema = new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}, orderId:String, paymentId:String,
 signature:String, amount:Number, currency:{type:String,default:'INR'}, status:{type:String,default:'created'}
},{timestamps:true});
export default mongoose.model('Payment', paymentSchema);
