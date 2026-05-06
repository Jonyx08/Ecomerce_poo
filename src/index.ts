import express, {Request, Response} from 'express'
import 'reflect-metadata'
import 'dotenv/config'
import {DataBase} from "./database/db"; 

const app = express()

function main(){
    const db = DataBase.getDataBaseInstance();
    db.init();
}

main();

app.get('/', (req: Request, res: Response) => res.send('hello world'))

app.listen(3000, () => console.log('server is running on port 3000'))
