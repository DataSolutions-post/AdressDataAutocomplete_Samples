import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const ADA_BASE_URL = process.env.ADA_API_BASE_URL;
const ADA_API_KEY = process.env.ADA_API_KEY;

// ---- CORS CONFIG ----
app.use(
    cors({
        origin: "*", // restrict in production
        methods: ["GET", "POST"],
        allowedHeaders: ["Content-Type"]
    })
);

app.use(express.json());

// ---- AXIOS CLIENT ----
const adaClient = axios.create({
    baseURL: ADA_BASE_URL,
    headers: {
        apikey: ADA_API_KEY
    },
    timeout: 10000
});

// ---- GENERIC PROXY HANDLER ----
async function proxyRequest(req, res, method, path) {
    try {
        const response = await adaClient.request({
            method,
            url: path,
            params: { ...req.query, limit: req.query.limit || 10 },
            data: req.body,
            headers: {
                addInfoColumns: req.headers["addinfocolumns"] || ""
            }
        });

        res.status(response.status).json(response.data);
    } catch (error) {
        console.log(error);
        if (error.response) {
            res
                .status(error.response.status)
                .json(error.response.data);
        } else {
            res
                .status(500)
                .json({ message: "Internal proxy error" });
        }
    }
}

// ---- QUERY ENDPOINTS ----

app.get("/api/postcode", (req, res) =>
    proxyRequest(req, res, "GET", "/PostCode")
);

app.get("/api/city", (req, res) =>
    proxyRequest(req, res, "GET", "/City")
);

app.get("/api/street", (req, res) =>
    proxyRequest(req, res, "GET", "/Street")
);

app.get("/api/housenumber", (req, res) =>
    proxyRequest(req, res, "GET", "/HouseNumber")
);

app.get("/api/inline", (req, res) =>
    proxyRequest(req, res, "GET", "/Inline")
);

app.get("/api/geocoordinates", (req, res) =>
    proxyRequest(req, res, "GET", "/GeoCoordinates")
);

// ---- VALIDATION ----

app.post("/api/validate", (req, res) =>
    proxyRequest(req, res, "POST", "/Validate")
);

// ---- HEALTH CHECK ----
app.get("/health", (_, res) => res.send("OK"));

// ---- START SERVER ----
app.listen(PORT, () => {
    console.log(`Wrapper server running on http://localhost:${PORT}`);
});