import { Request, request, Response, Router } from "express";
import handlers from "../handlers/users"
import userValidator from "../middlewares/userMiddleware"

const router = Router();

router.post("/register",userValidator,handlers.createUser);
router.get("/login",handlers.fetchUser);

export default router;