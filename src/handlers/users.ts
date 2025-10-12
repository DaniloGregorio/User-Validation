import { NextFunction, Request, Response } from "express";
import UserData from "../dtos/createUser.dto";
import { Query,Connect } from "../config/mysql";


const createUser = async (req : Request,res : Response,next : NextFunction)=>{
    
    let user: UserData = req.body;

    let query = `INSERT INTO USERDATA(FIRSTNAME,LASTNAME,EMAIL,USER_PASSWORD,ADMIN_ID)VALUES("${user.firstName}","${user.lastName}","${user.email}","${user.password}",${user.adminCode});`;

      try {
        const connection = await Connect();
        const result = await Query(connection, query);
    connection.end();

    return res.status(200).json({ result });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: "Failed to register user" });
  }
}

const fetchUser = async (req: Request, res: Response, next: NextFunction) => {
  const query = "SELECT * FROM USERDATA";

  try {
        const connection = await Connect();
        const result = await Query(connection, query);
    connection.end();
    console.log(result);

    return res.status(200).json({ result });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: "Failed to fetch user" });
  }
};


const comparativeFetch = async (res: Response, next:NextFunction)=>{

    let query ="SELECT EMAIL FROM USERDATA";

    try {
        const connection = await Connect();
        const result = await Query(connection, query);
    connection.end();

    return res.status(200).json({ result });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: "Failed to fetch user" });
  }
        
}

export default {createUser,fetchUser}