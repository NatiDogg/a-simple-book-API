import { config } from "dotenv";
import express from "express";
import connectDb from "./config/mongoDB.js";
import bookRouter from "./routes/bookRoutes.js";
config();
const app  = express();
const port = process.env.PORT || 3000; 

 // middleware
 app.use(express.json());

 //routes
app.use("/api/books",bookRouter);
 


const startServer = async()=>{
    
    try {
       // configurations
     await connectDb(); 
     app.listen(port,()=>{
        console.log(`server is listening in this port ${port}`);
     });

    } catch (error) {
       console.log(error.message)
       process.exit(1);
    }
}

startServer();

