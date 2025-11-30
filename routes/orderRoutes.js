const express = require("express");
const router = express.Router();
const controller = require("../controllers/orderController");

// Criar pedido
router.post("/", controller.createOrder);

// Listar todos 
router.get("/list", controller.getAllOrders);

// Obter por numeroPedido
router.get("/:id", controller.getOrderById);

// Atualizar
router.put("/:id", controller.updateOrder);

// Deletar
router.delete("/:id", controller.deleteOrder);

module.exports = router;
