
const express = require("express");
const app = express();
const path = require("path");
const MongoClient = require("mongodb").MongoClient;

const PORT = 5050;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const MONGO_URL = "mongodb://admin:qwerty@mongodb:27017";
const client = new MongoClient(MONGO_URL);

// GET all users
app.get("/getUsers", async (req, res) => {
    try {
        await client.connect(MONGO_URL);
        console.log("Connected successfully to server");

        const db = client.db("apnacollege-db");
        const data = await db.collection("users").find({}).toArray();

        res.send(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Database connection error");
    }
});

// POST new user
app.post("/addUser", async (req, res) => {
    try {
        const userObj = req.body;
        console.log(req.body);

        await client.connect(MONGO_URL);
        console.log("Connected successfully to server");

        const db = client.db("apnacollege-db");
        const data = await db.collection("users").insertOne(userObj);

        console.log(data);
        console.log("Data inserted in DB");

        res.send("User added successfully");
    } catch (error) {
        console.error(error);
        res.status(500).send("Database connection error");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

