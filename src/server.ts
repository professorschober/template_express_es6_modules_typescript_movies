import express from "express";
import cors from "cors";
import { movies } from "./data.js";
import type { Movie } from "./types.ts";

const app = express();
const PORT = process.env.PORT ?? 3002;

app.use(cors());
app.use(express.json());

/**
 * GET /movies
 * Liefert alle Filme.
 */
app.get("/movies", (_req, res) => {
    res.json(movies);
});

app.listen(PORT, () => {
    console.log(`Movies backend running on http://localhost:${PORT}`);
});