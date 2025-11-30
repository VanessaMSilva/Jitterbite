const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());
app.use(cors());

// rota raiz só para testar no navegador
app.get("/", (req, res) => res.send("API Online!"));

// Conexão com MongoDB (sem opções deprecated)
mongoose.connect("mongodb://localhost:27017/ordersdb")
  .then(() => console.log("MongoDB conectado!"))
  .catch(err => console.error("Erro ao conectar MongoDB:", err));

app.use("/order", orderRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
