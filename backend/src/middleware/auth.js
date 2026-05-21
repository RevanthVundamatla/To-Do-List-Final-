import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function protect(req,res,next){
 try{
  const header=req.headers.authorization||''; const token=header.startsWith('Bearer ')?header.slice(7):null;
  if(!token) return res.status(401).json({success:false,message:'No token'});
  const decoded=jwt.verify(token,process.env.JWT_SECRET); const user=await User.findById(decoded.id);
  if(!user) return res.status(401).json({success:false,message:'User not found'});
  req.user=user; next();
 }catch(e){res.status(401).json({success:false,message:'Invalid token'});}
}
