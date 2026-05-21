import nodemailer from 'nodemailer';
export async function sendOtpEmail(email, otp){
 const transporter = nodemailer.createTransport({service:'gmail',auth:{user:process.env.EMAIL_USER,pass:process.env.EMAIL_PASS}});
 await transporter.sendMail({from:process.env.EMAIL_USER,to:email,subject:'Todo App OTP Verification',html:`<h2>Your OTP is ${otp}</h2><p>Valid for 10 minutes.</p>`});
}
