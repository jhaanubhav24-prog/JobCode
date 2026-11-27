import mongoose from "mongoose";


const connectDb = async ()=>{
         
    if(!process.env.mongoURI)
    {
        throw new Error("MONGO URI IS NOT PRESENT");
    }

    await mongoose.connect(process.env.mongoURI);
    console.log("Connected to MongoDb Database successfully");
}

export default connectDb;