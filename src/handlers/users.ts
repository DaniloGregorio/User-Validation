import { Request, Response } from "express";
import UserData from "../dtos/createUser.dto";


export function createUser(req:Request,res:Response){
    const user: UserData = req.body;
    return res.status(201).json({message:"User created",user});
}