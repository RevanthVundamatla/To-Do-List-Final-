import jwt from 'jsonwebtoken';
export const signToken = (user)=> jwt.sign({id:user._id,email:user.email,premium:user.premium}, process.env.JWT_SECRET, {expiresIn:process.env.JWT_EXPIRES || '7d'});
