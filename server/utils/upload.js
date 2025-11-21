import multer from "multer";
//import {GridFsStorage} from 'multer-gridfs-storage';
import dotenv from "dotenv";
import { request } from "express";

dotenv.config();

const username = process.env.DB_USERNAME;
const password = process.env.DB_PASSWORD;

const storage = new multer.memoryStorage({
  url: `mongodb+srv://${username}:${password}@blog-app.xs6mcbb.mongodb.net/?retryWrites=true&w=majority&appName=blog-app`,
  options: { useNewUrlParser: true, useUnifiedTopology: true },
  file: (request, file) => {
    const match = ["image/png", "image/jpg", "image/jpeg"];

    if (match.indexOf(file.mimetype) === -1) {
      return `${Date.now()}-blog-${file.originalname}`;
    }

    return {
      bucketName: "photos",
      filename: `${Date.now()}-blog-${file.originalname}`,
    };
  },
});

export default multer({ storage });
