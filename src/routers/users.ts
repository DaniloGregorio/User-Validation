import { Request, request, Response, Router } from "express";
import UserHandlers from "../handlers/users";
import AuthHandlers from "../handlers/userAuth";
import userValidator from "../middlewares/userMiddleware";
import authenticateToken from "../middlewares/authMiddleware";

const router = Router();

router.post("/register",userValidator,UserHandlers.createUser);

router.post("/login",AuthHandlers.loginUser);

router.get("/",authenticateToken,UserHandlers.FetchDataUser);

export default router;