const mongoose = require("mongoose");

const ObjectId = mongoose.Schema.ObjectId

const UserSchema = mongoose.Schema({
  email:{type:String, unique:true},
  password:String,
  name:String
})
const AdminSchema = mongoose.Schema({
  email:{type:String, unique:true},
  password:String,
  name:String
})

const CourseSchema = mongoose.Schema({
  title:String,
  Desc:String,
  user:{
    type:ObjectId,
    ref:'User'
  }
})

const PurchaseSchema = mongoose.Schema({
  user:{type:ObjectId,ref:"User",required:true},
course:{type:ObjectId,ref:"Course",required:true},
purchasedDate:{type:Date,default:Date.now}

})


const User = mongoose.model("User", UserSchema);
const Admin = mongoose.model("Admin", AdminSchema);
const Course = mongoose.model("Course", CourseSchema);
const Purchase = mongoose.model("Purchase", PurchaseSchema);

module.exports = {
  User,
  Admin,
  Course,
  Purchase
};
