import { NextFunction, Request, Response } from "express";
import UserData from "../dtos/createUser.dto";
import { Query,Connect } from "../config/mysql";


const createUser = async (req : Request,res : Response,next : NextFunction)=>{
    
    let user: UserData = req.body;

    let query = `INSERT INTO USERDATA(FIRSTNAME,LASTNAME,EMAIL,USER_PASSWORD)VALUES("${user.firstName}","${user.lastName}","${user.email}","${user.password}")`;

     Connect()
        .then((connection)=>{
            Query(connection,query)
            .then((result)=>{
                console.log(result);

                return res.status(200).json({
                    result
                });
            })
        
            .catch((error)=>{ 
            return res.status(200).json();
            })
            .finally(()=>{
            console.log("closing connection");
                connection.end();
            })
        });
}

const fetchUser = async ( req:Request,res: Response, next:NextFunction)=>{

    let query = "SELECT * FROM USERDATA";
    
    Connect()
        .then((connection)=>{
            Query(connection,query)
            .then((result)=>{
                console.log(result);

                return res.status(200).json({
                    result
                });
            })
        
            .catch((error)=>{ 
            return res.status(200).json();
            })
            .finally(()=>{
            console.log("closing connection");
                connection.end();
            })
        });
}

export default {createUser,fetchUser}