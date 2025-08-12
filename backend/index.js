import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connect } from "mongoose";
import { connectDB } from "./config/db.js";
import { errorHandler } from "./middleware/error.js";
import videoRoutes from "./routes/video.js"
import signUploadRoutes from "./routes/sign-upload.js"
dotenv.config();

const app = express();
const port = process.env.PORT 

app.use(cors());
app.use(express.json());

app.use("/api/video", videoRoutes);
app.use("/api/sign-upload", signUploadRoutes);

app.use(errorHandler);

app.listen(port, ()=>{
    //database connect
    connectDB();
    console.log(`server run on port ${port}`)
})








// import express from "express";
// import dotenv from "dotenv";
// import mongoose from "mongoose";
// import cors from "cors";
// import { generateSignature, createVideo } from "./controllers/videoController.js";

// dotenv.config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// // MongoDB connect
// mongoose.connect(process.env.MONGO_URI, { 
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("MongoDB connected"))
// .catch((err) => console.error(err));

// // Routes
// app.post("/api/sign-upload", generateSignature);
// app.post("/api/video", createVideo);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
