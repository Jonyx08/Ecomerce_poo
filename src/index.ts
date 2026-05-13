import express, {Request, Response} from 'express'
import 'reflect-metadata'
import { Express } from 'express';
import 'dotenv/config'
import {DataBase} from "./database/db"; 
import userRouter from './routes/user.routes';

const app = express()

async function main(){
    const db = DataBase.getDataBaseInstance();
    await db.init();
}

main();

app.use(express.json());

app.use('/api/', userRouter)

app.listen(3000, () => console.log('server is running on port 3000'))
