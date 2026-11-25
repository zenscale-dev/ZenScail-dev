import express from "express"
import {cfg} from '../src/config'
const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.json({msg:"hello welcome"})
})
app.listen(cfg.port,()=>{
    console.log(`server is running at the port ${cfg.port}`)
})