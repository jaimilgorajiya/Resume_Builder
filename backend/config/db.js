import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://jaimilgorajiya:resume123@cluster0.sjv0gkg.mongodb.net/RESUMEBUILDER')
    .then(() => {
        console.log('DB CONNECTED')
    })
}