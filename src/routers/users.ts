import { Request, request, Response, Router } from "express";
import createUser from "../handlers/users";
import userValidator from "../middlewares/userMiddleware"

const router = Router();

router.post("/register",userValidator,createUser)
router.get("/login",(req:Request,res:Response)=>{
    res.send("hello world")

});


export default router;