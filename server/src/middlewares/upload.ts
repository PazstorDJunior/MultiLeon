import multer from "multer";

const storage = multer.memoryStorage(); // Guarda imagen en memoria como buffer

const upload = multer({ storage });

export default upload;
