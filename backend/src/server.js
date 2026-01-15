import express from 'express'
import dotenv from 'dotenv'
import cors from "cors"
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import chatRoutes from './routes/chat.routes.js'
import {connect_db} from './lib/db.js'
import cookieParser from 'cookie-parser'

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
connect_db();

app.use(cookieParser());// help to access cookies inside the request
app.use(express.json());

app.use('/api/auth',authRoutes);
app.use('/api/users',userRoutes);
app.use('/api/chats',chatRoutes);


app.listen(port,()=>{
    console.log(`listening to port ${port}...`)
})