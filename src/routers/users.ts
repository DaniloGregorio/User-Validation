import { Router } from "express";
import {createUser} from "../handlers/users";
import userValidator from "../middlewares/userMiddleware"

const router = Router();

router.post("/",userValidator,createUser)

export default router;