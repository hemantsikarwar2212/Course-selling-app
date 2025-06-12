const jwt = require('jsonwebtoken');
const jwt_secret = process.env.JWT_SECRET
function adminAuth(req,res,next){
const token = req.headers.authorization?.split(" ")[1];
if(!token) return res.status(401).json({
  msg:"token missing"
})
try{
  const decoded = jwt.verify(token,jwt_secret);
  req.user = decoded
  next();
}catch(err){
  res.json("invalid token")
}
}

module.exports = adminAuth