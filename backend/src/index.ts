import express from "express"
import cookieParser from "cookie-parser"
import { prisma } from "../lib/prisma.js";

const app = express()

app.use(cookieParser())

app.use(express.json())


app.post('/register', (req, res)=>{
    let {username, name, password} = req.body

    
})

app.post("/login" , (req, res)=>{

})

app.get('/conversations', async ()=>{
    
})

app.post('/conversations', async ()=>{

})



app.listen(3000, ()=>{
    console.log("server is running on port 3000");
})