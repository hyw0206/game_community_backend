import dotenv from "dotenv";
import express from "express";
import cors from "cors";

dotenv.config();

const app = express();

const PORT = process.env.PORT || "8080";

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// JSON -> req.body
app.use(express.json());

// 한글 URL
app.use(express.urlencoded({ extended: true }));

app.listen(PORT, () => {
    console.log(`${PORT}번 포트에서 서버 실행중`);
});
