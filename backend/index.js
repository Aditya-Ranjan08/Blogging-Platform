import express from 'express';
import dotenv from "dotenv";
import mongoose from 'mongoose';
import userRoute from "./routes/user.route.js";
import blogRoute from "./routes/blog.route.js";
import fileUpload from 'express-fileupload';
import { v2 as cloudinary } from 'cloudinary';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();
dotenv.config();

const port = process.env.PORT;
const MONGO_URL=process.env.MONGO_URI;
//console.log(MONGO_URL);

//middleware
app.use(express.json());
app.use(cookieParser());

app.use(fileUpload({
    useTempFiles:true,
    tempFileDir:"/tmp/"
}));

// ---------------- CORS ----------------
const allowedOrigins = new Set([
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://blogging-platform-adi.vercel.app",
]);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (for example, server-to-server calls).
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);



// DB code
try {
    mongoose.connect(MONGO_URL)
    console.log("Connected to MongoDB")
} catch (error) {
    console.log(error)
}

//defining routes
app.use("/api/users",userRoute);
app.use("/api/blogs",blogRoute);

//CLOUDINARY
cloudinary.config({ 
        cloud_name: process.env.CLOUD_NAME, 
        api_key: process.env.CLOUD_API_KEY, 
        api_secret: process.env.CLOUD_SECRET_KEY // Click 'View API Keys' above to copy your API secret
    });

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
});
