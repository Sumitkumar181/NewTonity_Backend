const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./config/db");

//routes
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/user", userRoutes);
app.get("/", (req, res) => {
  return res.status(200).send("OK");
});

db();

app.listen(process.env.PORT, () => {
  console.log(`Server is running on PORT ${process.env.PORT}`);
});
