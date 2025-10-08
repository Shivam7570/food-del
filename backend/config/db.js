// import mongoose from "mongoose";

// export const connectDB = async () => {
//   await mongoose
//     .connect(
//       process.env.MONGO_URL
//     )
//     .then(() =>console.log("DB Connected"));
// };

import mongoose from "mongoose";
export const connectDB= async ()=>{
   const ne= await mongoose.connect('mongodb+srv://shivamrajpootshivam0:LokXaLefevA50oql@cluster0.uvazifv.mongodb.net/food-del').then(()=>console.log("db connected"));
    
}
