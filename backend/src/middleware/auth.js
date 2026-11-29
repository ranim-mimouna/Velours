import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function auth(req,res,next){
  try{ const h=req.headers.authorization||''; const token=h.startsWith('Bearer ')?h.slice(7):null; if(!token)return res.status(401).json({message:'Connexion requise.'});
    const payload=jwt.verify(token,process.env.JWT_SECRET); const user=await User.findById(payload.id).select('-password'); if(!user||!user.active)return res.status(401).json({message:'Compte indisponible.'}); req.user=user; next();
  }catch(e){return res.status(401).json({message:'Session invalide ou expirée.'});}
}
export const allow=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({message:'Action non autorisée.'});
