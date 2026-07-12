const mongoose = require('mongoose');

const connectDb=async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");
        console.log("connection successfull");
    }catch(err){
        console.log(err);
    }
}

module.exports=connectDb;