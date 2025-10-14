import config from "../config/config";
import JWTPayload from "../dtos/JWT.dto"
import { Request,Response,NextFunction } from "express";
import jwt from 'jsonwebtoken';

declare module 'express'{
  export interface Request{
    user?:{
      id:number;
      email:string;
      iat:number;
      exp:number;
    }
  }
}


const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access denied. Token missing." });
  }

  jwt.verify(token,config.jwtconfig.secret as string, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token." });
    }
    const payload = decoded as unknown as JWTPayload;

     req.user = {
      id: payload.id,
      email: payload.email,
      iat: typeof payload.iat === "string" ? parseInt(payload.iat) : payload.iat,
      exp: typeof payload.exp === "string" ? parseInt(payload.exp) : payload.exp,
    };

    next();
  });
};

export default authenticateToken;
