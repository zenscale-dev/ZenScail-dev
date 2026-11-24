import express from "express"

const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.json({msg:"hello welcome"})
})
app.listen(4000,()=>{
    console.log("server is running at the port 4000")
})