import express from "express";

const app:express.Application = express();

app.get('/',(req,res)=>{
    res.send("<h3>Hello</h3>");
})

app.listen(3000);