import config from "../config/config";
import jwt from "jsonwebtoken";
import { Connect,Query } from "../config/mysql";
import { Request,NextFunction, Response } from "express";
import UserData from "../dtos/createUser.dto";

const loginUser = async (req:Request,res:Response,next: NextFunction)=>{
    const user : UserData = req.body;

    const loginQuery = "SELECT * FROM USERDATA WHERE EMAIL = ? AND USER_PASSWORD = ?";
     try {
        
        const connection = await Connect();
        const result: any = await Query(connection,loginQuery,[user.email,user.password]);
        connection.end();

        if (!Array.isArray(result) || result.length === 0) {
        return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
        { id: result[0].ID, email: result[0].EMAIL },
        config.jwtconfig.secret,
        { expiresIn: config.jwtconfig.expires }
        );

        return res.status(200).json({
        message: "Login successful",
        token,
        });
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({ error: "Login failed" });
    }
}
export default {loginUser};