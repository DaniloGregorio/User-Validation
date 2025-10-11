import express from "express";
import usersRouter from "./routers/users"
import config from "./config/config";



const router =  express();
router.use(express.json());


router.use("/user",usersRouter);



router.listen(config.server.port,()=>{
    console.log(`Running in port ${config.server.port}`);
});

