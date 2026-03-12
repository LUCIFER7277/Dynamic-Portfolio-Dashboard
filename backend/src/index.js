const express = require("express");
const cors = require("cors");
require("dotenv").config();

const stockRoutes = require("./routes/stocks");

const app = express();

app.use(cors({origin : "http://localhost:5173"}));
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
