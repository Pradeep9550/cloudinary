import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

export const generateSignature = (req, res, next) => {
    const { folder } = req.body;

    if (!folder) {
        res.status(400);
        return next(new Error("Folder name is required"));
    }

    try {
        const timestamp = Math.round(new Date().getTime() / 1000);

        const signature = cloudinary.utils.api_sign_request(
            { timestamp, folder },
            process.env.CLOUDINARY_API_SECRET
        );

        res.status(200).json({ timestamp, signature });
    } catch (error) {
        console.error("Error generating signature:", error);
        res.status(500);
        next(error);
    }
};







// import { v2 as cloudinary } from "cloudinary";
// import Video from "../models/Video.js";

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
//   secure: true,
// });

// // Generate signature for signed upload
// export const generateSignature = (req, res, next) => {
//   const { folder } = req.body;

//   if (!folder) {
//     res.status(400);
//     return next(new Error("Folder is required"));
//   }

//   try {
//     const timestamp = Math.round(Date.now() / 1000);
//     const signature = cloudinary.utils.api_sign_request(
//       { timestamp, folder },
//       process.env.CLOUDINARY_API_SECRET
//     );
//     res.json({ timestamp, signature });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Failed to generate signature" });
//   }
// };

// // Save uploaded URLs in DB
// export const createVideo = async (req, res, next) => {
//   const { imgUrl, videoUrl } = req.body;
//   if (!imgUrl || !videoUrl) {
//     return res.status(400).json({ message: "Image URL and Video URL are required" });
//   }

//   try {
//     const video = await Video.create({ imgUrl, videoUrl });
//     res.status(201).json({ success: true, video });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Failed to save video data" });
//   }
// };
