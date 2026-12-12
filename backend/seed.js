require("dotenv").config();
const bcrypt=require("bcryptjs"); const mongoose=require("mongoose");
const User=require("./models/User"); const Room=require("./models/Room");
(async()=>{await mongoose.connect(process.env.MONGO_URI);
const password=await bcrypt.hash("admin123",10);
await User.updateOne({email:"admin@hostel.com"},{$set:{name:"Hostel Admin",password,role:"admin"}},{upsert:true});
if(await Room.countDocuments()===0) await Room.insertMany([
{roomNumber:"A-101",block:"A",floor:1,capacity:2,type:"double"},
{roomNumber:"A-102",block:"A",floor:1,capacity:2,type:"double"},
{roomNumber:"B-201",block:"B",floor:2,capacity:3,type:"triple"},
{roomNumber:"B-202",block:"B",floor:2,capacity:4,type:"dormitory"}]);
console.log("Seed complete. Login: admin@hostel.com / admin123"); await mongoose.disconnect();})();
