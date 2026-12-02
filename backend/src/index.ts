import express from "express";
import { cfg } from "./config";
import { connectMongo } from "./db/mongo.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ msg: "hello welcome" });
});

async function startServer() {
    try {
        await connectMongo();

        app.listen(cfg.port, () => {
            console.log(`Server is running at port ${cfg.port}`);
        });

    } catch (err) {
        console.error(
            "Could not connect to MongoDB:",
            (err as Error).message
        );

        process.exit(1);
    }
}

startServer();