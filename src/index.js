import {app} from './app'
import dotenv from 'dotenv'
import express from'express'
import connectDB from './db/index.js'
dotenv.config({
    path:'./.env'
})

connectDB()
.then(()=>{
    app.listen(process.env.PORT|| 8000,()=>{
        console.log(`Server is Running: ${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.log("Mongodb connection failed !!!",err)
})








