import { NextFunction, Request, Response } from "express";
import UserData from "../dtos/createUser.dto";

function firstNameValidator(data:UserData){
     if (!data.firstName || typeof data.firstName !== "string" || data.firstName.trim().length < 3){
        throw new Error("invalid first name");
    }
    return data.firstName;
}
function lastNameValidator(data:UserData){
    if (!data.lastName || typeof data.lastName !== "string" || data.lastName.trim().length < 2){
        throw new Error("invalid last name");
    }
    return data.lastName;
}
function emailValidator(data:UserData){
   if (!data.email || typeof data.email !== "string" || !data.email.includes("@")){
        throw new Error("invalid email");
    }
    return data.email;
}
function passwordValidator(data:UserData){
   if (!data.password || typeof data.password !== "string" || data.password.trim().length < 4){
        throw new Error("invalid password");
    }
    return data.password;
}


export default function userValidator(req: Request,res:Response,next: NextFunction) {
try{
    const data:UserData = req.body;

    firstNameValidator(data);
    lastNameValidator(data);
    emailValidator(data);
    passwordValidator(data);
    

    next();
}catch(error : any){
    return res.status(400).json({error:error.message});
}
}

