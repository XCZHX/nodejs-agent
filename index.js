import { runAgent, init } from "./agent.js";
import cors from "cors";
import express from "express";

const app = express();
app.use(cors());
app.use(express.json());

init();

app.post("/chat", async (req, res) => {
    const { message, model } = req.body;
    // console.log(message, model);
    const result = await runAgent(message, model);
    // console.log(result);
    res.json({ message: result });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});