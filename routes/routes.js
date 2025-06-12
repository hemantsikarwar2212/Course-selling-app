const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const jwt_secret = process.env.JWT_SECRET;
const bcrypt = require('bcrypt');
const {z} = require('zod');
const {userAuth} = require("../middleware/auth")

const {Course, User} = require('../models/models')



router.post('/signup',async (req,res)=>{
  const reqschema = z.object({
    email:z.string().min(3).max(100).email(),
    password:z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
    name:z.string()
  })
const ParsedWithSuccess = reqschema.safeParse(req.body);
 if(!ParsedWithSuccess){
  res.json({
    msg:"invalid format"
  })
  return
 }
const {email,password,name} = req.body;
try{
  const hashedPass = await bcrypt.hash(password,5);

  await User.create({
    email,
    password:hashedPass,
    name
  })
} catch(err){
  res.json({
    error:err
  })
}
res.json({
  msg:"user created successfully"
})

})
router.post('/signin',async (req,res)=>{
  const {email,password} = req.body;
  const response1 =await  User.findOne({
    email:email,

  })

  const comparedPass = await bcrypt.compare(password,response.password);

  if(comparedPass){
    const token = jwt.sign({
      email:response1.email,
      id:response1._id
    },jwt_secret)
    res.json({
      token:token
    })
  }else{
    res.json({
      msg:"incorrect info"
    })
  }
})
router.get('/courses',userAuth,async (req,res)=>{
try {
  const courses = await Course.find();
  res.json(courses)
}catch(err){
  res.json({
    error:err.message
  })
}
})
module.exports = router