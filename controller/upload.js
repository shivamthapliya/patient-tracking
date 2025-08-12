const multer = require('multer');
const { upload, f } = require('../config/multerConfig');
const { VisitImage } = require('../models'); // Sequelize model

const uploadToS3 = (req, res) => {
    upload.single('file')(req, res, async function (err) {
      const { visitId } = req.body;
    console.log("File upload request received");
    f();

    if (err instanceof multer.MulterError || err) {
      console.error("Multer error:", err);
      return res.status(400).json({ error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileUrl = req.file.location;

    if (!visitId) {
      return res.status(400).json({ error: 'visitId is required in request body' });
    }

    try {
      const imageEntry = await VisitImage.create({
        visitId,
        imageUrl: fileUrl,
      });
      console.log("Image entry created:", fileUrl, imageEntry);
      res.status(200).json({ message: 'File uploaded and DB entry created', imageUrl: fileUrl, visitId: imageEntry });
    } catch (dbError) {
      console.error('Database error:', dbError);
      return res.status(500).json({ error: 'Failed to save image info in DB' });
    }
  });
};

module.exports = { uploadToS3 };
