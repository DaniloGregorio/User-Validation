import { NextFunction, Request, Response } from "express";
import UserData from "../dtos/createUser.dto";
import { Query,Connect } from "../config/mysql";


const createUser = async (req : Request,res : Response,next : NextFunction)=>{
    
    const user: UserData = req.body;

    const query = `INSERT INTO USERDATA(FIRSTNAME,LASTNAME,EMAIL,USER_PASSWORD,ADMIN_ID)VALUES( ? , ? , ? , ? , ? );`;
    const checkQuery = `SELECT * FROM USERDATA WHERE EMAIL = ?;`;

    try {
      const connection = await Connect();
      const checkQueryResult = await Query(connection, checkQuery,[user.email]);

      if(Array.isArray(checkQueryResult) && checkQueryResult.length > 0){
        connection.end();
        return res.status(400).json({message : "user already registered"});
       }
  const result = await Query(connection,query,[user.firstName, user.lastName, user.email,user.password,user.adminCode]);
  connection.end();
  return res.status(200).json({message : "user registered"});
        
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: "Failed to register user" });
  }
}

const FetchDataUser = async (req: Request, res: Response, next: NextFunction) => {
  
   

    const checkQuery = `SELECT * FROM USERDATA WHERE EMAIL = ?;`;

    try {
      const connection = await Connect();
      const checkQueryResult = await Query(connection, checkQuery,[req.user?.email]);

      if(Array.isArray(checkQueryResult) && checkQueryResult.length > 0){
        connection.end();
        return res.status(400).json({message : "proceed to login"});
       }
      }catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: "user not registered" });
  }
};

export default {createUser,FetchDataUser}