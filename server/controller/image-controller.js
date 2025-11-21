import mongoose from "mongoose";

let gfs;

mongoose.connection.once("open", () => {
  gfs = new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
    bucketName: "fs",
  });
});

export const uploadImage = (req, res) => {
  if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

  const filename = `${Date.now()}-${req.file.originalname}`; // keep track of filename
  const uploadStream = gfs.openUploadStream(filename);

  uploadStream.end(req.file.buffer);

  uploadStream.on("finish", () => {
    res
      .status(200)
      .json({ imageUrl: `http://localhost:8000/file/${filename}` });
  });

  uploadStream.on("error", (err) => {
    res.status(500).json({ msg: err.message });
  });
};

export const getImage = async (req, res) => {
  try {
    if (!gfs) return res.status(500).json({ msg: "GridFS not initialized" });

    const files = await gfs.find({ filename: req.params.filename }).toArray();
    if (!files || files.length === 0)
      return res.status(404).json({ msg: "Image not found" });

    const downloadStream = gfs.openDownloadStreamByName(req.params.filename);
    downloadStream.pipe(res);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// export const getImage = async (req, res) => {
//   try {
//     if (!gfs) {
//       return res.status(500).json({ msg: "GridFS not initialized" });
//     }

//     const downloadStream = gfs.openDownloadStreamByName(req.params.filename);

//     downloadStream.on("error", () => {
//       res.status(404).json({ msg: "Image not found" });
//     });

//     downloadStream.pipe(res);
//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// const url = 'https://localhost:8000'

// export const uploadImage = (request,response) => {
//     if(!request.file){
//         return response.status(404).json({msg:'file not found'});
//     }

//     const imageurl = `${url}/file/${request.file.filename}`;

//     return response.status(200).json(imageurl);
// }
