import express from "express";
import usersRouter from "./routers/users"


const app =  express();
app.use(express.json());


app.use("/register",usersRouter);

const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`Running in port ${PORT}`);
});

