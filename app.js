const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('../Course-Selling-App/routes/routes');
require('dotenv').config();

const app = express();
app.use(express.json());


mongoose.connect("")
.then(()=>{
  console.log('mongo connected');
  
})
.catch(err=>console.log(err))


app.use('/api/users', userRoutes);
// app.use('/api/admin', adminRoutes);

app.listen(3000,()=>{
  console.log(`port is running`);
  
})