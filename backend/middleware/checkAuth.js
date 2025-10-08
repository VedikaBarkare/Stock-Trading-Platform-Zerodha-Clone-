// import { User } from "../models/UserModel.js";
// import httpStatus from 'http-status';
// import bcrypt , {hash} from 'bcrypt';

 
// const login = async (req,res) => {
//   const {username , password} = req.body;

//   if(!username || !password){
//       return res.status(404).json({message : "Please Provide.."})
//     }

//   try{
//     let user = await User.find({username})
//     if(!user){
//       return res.status(httpStatus.NOT_FOUND).json({message : "User not Found"})
//     }

//     if(bcrypt.compare(password.user.password)){
//       let token = crypto.randomBytes(20).toString("hex")

//       user.token = token;
//       await user.save()
//       return res.status(httpStatus.OK).json({token : token})
//     }

//   }catch (e){
//     return res.status(500).json({message : "Something went Wrong .. "})
//   }
// }


// const register = async (req,res) => {
//   const {username,email,password} = req.body;

//   try{
//     let existingUser = await User.findOne({username})
//     if(existingUser){
//       return res.status(httpStatus.FOUND).json({message : "User alredy exists"})
//     }

//     const hashedPassword = await bcrypt.hash(password,10)

//     const newUser = new User({
//       username : username,
//       email : email,
//       password : hashedPassword
//     })

//     await newUser.save()

//     res.status(httpStatus.CREATED).json({message : "User Registered"})

//   }catch(e){
//     res.json({message : "Something went wrong ..!!.."})
//   }

// }

// export {login , register}

import admin from '../firebaseAdmin.js';

export const checkAuth = async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.split('Bearer ')[1];
  if (!token) return res.status(401).send('Unauthorized');

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded; // user info
    next();
  } catch {
    return res.status(401).send('Invalid token');
  }
};
