import express from 'express';
import { Collection, MongoClient } from 'mongodb';
import bodyParser from 'body-parser';
import cors from 'cors'
import 'dotenv/config';

const url = process.env.MONGO_URL;
const client = new MongoClient(url);

const dbName = process.env.DB_NAME;
const app = express();
const PORT = process.env.PORT;

app.use(bodyParser.json())
app.use(cors())

await client.connect()

// get all the passwords
app.get('/', async (req, res) => {
    const db = client.db(dbName)
    const collection = db.collection('passwords')
    const findResult = await collection.find({}).toArray()
    res.send(findResult)
});

// save a password
app.post('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName)
    const collection = db.collection('passwords')
    const findResult = await collection.insertOne(password)
    res.send({success : true, result: findResult})
});

// delete a password by id
app.delete('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName)
    const collection = db.collection('passwords')
    const findResult = await collection.deleteOne(password)
    res.send({success : true, result: findResult})
});


app.listen(PORT, () => {
    console.log(`Server listening on port http://localhost:${PORT}`);
});