const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const mangaRoutes = require("./routes/mangaRoutes");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/manga", mangaRoutes);

app.get("/", (req, res) => {
  res.send("Server Mangaku API Berjalan!");
});

sequelize
  .sync()
  .then(() => {
    console.log("Database MySQL terhubung & tersinkronisasi");
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Gagal terhubung ke Database MySQL:", err.message);
  });
