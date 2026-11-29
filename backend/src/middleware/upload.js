import multer from 'multer'; import path from 'path'; import fs from 'fs';
const dir=path.resolve('uploads'); fs.mkdirSync(dir,{recursive:true});
const storage=multer.diskStorage({destination:(_r,_f,cb)=>cb(null,dir),filename:(_r,f,cb)=>cb(null,`${Date.now()}-${Math.random().toString(36).slice(2)}${path.extname(f.originalname).toLowerCase()}`)});
export const upload=multer({storage,limits:{fileSize:6*1024*1024},fileFilter:(_r,f,cb)=>cb(null,/^image\/(jpeg|png|webp)$/.test(f.mimetype))});
