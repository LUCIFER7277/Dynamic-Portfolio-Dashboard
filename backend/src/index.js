const express = require("express");
const cors = require("cors");
require("dotenv").config();

const stockRoutes = require("./routes/stocks");

const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL;
app.use(cors({origin : FRONTEND_URL}));
app.use(express.json());

app.use("/api", stockRoutes);

app.get("/health", (req, res) => res.json({ status: "OK" }));
app.get("/", (req, res) => {
    res.send("Hello World");
})

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});
