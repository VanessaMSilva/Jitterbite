const Order = require("../models/Order");

function mapOrder(body) {
    return {
        orderId: body.numeroPedido,
        value: body.valorTotal,
        creationDate: new Date(body.dataCriacao),
        items: (body.items || []).map(i => ({
            productId: Number(i.idItem),
            quantity: i.quantidadeItem,
            price: i.valorItem
        }))
    };
}

exports.createOrder = async (req, res) => {
    try {
        const mappedData = mapOrder(req.body);
        const order = new Order(mappedData);
        await order.save();
        return res.status(201).json(order);
    } catch (err) {
        // erro de validação / duplicidade
        return res.status(400).json({ error: "Erro ao criar pedido", details: err.message });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findOne({ orderId: req.params.id });
        if (!order) return res.status(404).json({ error: "Pedido não encontrado" });
        return res.json(order);
    } catch (err) {
        return res.status(400).json({ error: "Erro ao buscar pedido" });
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        return res.json(orders);
    } catch (err) {
        return res.status(500).json({ error: "Erro ao listar pedidos" });
    }
};

exports.updateOrder = async (req, res) => {
    try {
        const mappedData = mapOrder(req.body);
        const order = await Order.findOneAndUpdate({ orderId: req.params.id }, mappedData, { new: true });
        if (!order) return res.status(404).json({ error: "Pedido não encontrado" });
        return res.json(order);
    } catch (err) {
        return res.status(400).json({ error: "Erro ao atualizar pedido" });
    }
};

exports.deleteOrder = async (req, res) => {
    try {
        const order = await Order.findOneAndDelete({ orderId: req.params.id });
        if (!order) return res.status(404).json({ error: "Pedido não encontrado" });
        return res.json({ message: "Pedido deletado com sucesso" });
    } catch (err) {
        return res.status(400).json({ error: "Erro ao deletar pedido" });
    }
};
