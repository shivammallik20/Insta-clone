import multer from "multer";

const stroage = multer.memoryStorage();

export const uploads = multer({storage});