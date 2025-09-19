const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();

// Connecting to MongoDb Client
const url = process.env.Mongo_URI;
const client = new MongoClient(url);
const dbName = process.env.DB_NAME;

const app = express();
const port = 7000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

async function connectDB() {
    await client.connect();
    console.log(" Connected to MongoDB");
}

connectDB();

// Get all passwords
app.get('/', async (req, res) => {
    try {
        const db = client.db(dbName);
        const collections = db.collection('password');
        const findResult = await collections.find({}).toArray(); // ✅ fix
        res.json(findResult);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Save a password
app.post('/', async (req, res) => {
    try {
        const password = req.body;
        const db = client.db(dbName);
        const collection = db.collection('password');
        const findResult = await collection.insertOne(password);
        res.send({ success: true, result: findResult });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a password by id
// Delete a password by MongoDB _id
app.delete('/', async (req, res) => {
    try {
        const { id } = req.body; // expects { "id": "mongoIdString" }

        if (!id) {
            return res.status(400).json({ error: "ID is required" });
        }

        const db = client.db(dbName);
        const collection = db.collection('password');

        const result = await collection.deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Password not found" });
        }

        res.json({ success: true, result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.put('/update', async (req, res) => {
    try {
        const { id, website, username, password } = req.body; 
        // expects { "id": "...", "website": "...", "username": "...", "password": "..." }

        const db = client.db(dbName);
        const collection = db.collection('password');

        const result = await collection.updateOne(
            { _id: new ObjectId(id) },   // find the existing document
            { $set: { website, username, password } }  // update fields
        );

        res.send({ success: true, result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.listen(port, () => {
    console.log(` Server is listening on http://localhost:${port}`);
});
