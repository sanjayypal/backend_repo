const multer = require("multer");
const path = require("path");

const storage = multer.memoryStorage({
  destination: (req, file, cb) => {
    cb(null, "");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage });


const uploadBanner = () => {
  const fields = [];
  fields.push({ name: "image", maxCount: 1 });
  return upload.fields(fields);
};

exports.uploadBanner = uploadBanner;
