const multer = require('multer');
const multerS3 = require('multer-s3');
// const { S3Client } = require('@aws-sdk/client-s3')
// const AWS = require('aws-sdk');

const { S3Client } = require('@aws-sdk/client-s3');
const { fromEnv } = require('@aws-sdk/credential-provider-env');


const s3 = new S3Client({
  region: 'ap-south-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});
const f=function func(){
    console.log("AWS_ACCESS_KEY_ID", process.env.AWS_ACCESS_KEY_ID);
    console.log("AWS_SECRET_ACCESS_KEY", process.env.AWS_SECRET_ACCESS_KEY);
}

const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];

const upload = multer({
  storage: multerS3({
    s3,
    bucket: 'migration-project-upes',
    // acl: 'public-read',
    contentType: multerS3.AUTO_CONTENT_TYPE, // auto-detects from file
    contentDisposition: (req, file, cb) => {
      cb(null, 'inline'); // ensures browser shows image instead of downloading
    },
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      const uniqueName = `${Date.now()}-${file.originalname}`;
      cb(null, uniqueName);
    }
  }),
  limits: { fileSize: 1 * 1024 * 1024 }, // 1 MB
  fileFilter: function (req, file, cb) {
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (JPEG, PNG, WEBP) are allowed!'), false);
    }
  }
});

module.exports = {upload, f};
