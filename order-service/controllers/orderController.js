const axios = require('axios');
const OrderModel = require('../models/orderModel');
const services = require('../config/services');

class OrderController {
  static async index(req, res) {
    try {
      const orders = await OrderModel.findAll();
      res.json(orders);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async show(req, res) {
    try {
      const order = await OrderModel.findById(req.params.id);
      if (!order) return res.status(404).json({ error: 'Pedido não encontrado' });
      res.json(order);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async store(req, res) {
    try {
      const { user_id, items } = req.body;
      // items = [{ product_id, quantity }]

      // 1. Validar usuário
     // try {
       // await axios.get(`${services.USER_SERVICE}/users/${user_id}`);
     // } catch {
       // return res.status(404).json({ error: 'Usuário não encontrado' });
     // }
     
try {
  await axios.get(`${services.USER_SERVICE}/users/${user_id}`);
} catch (err) {
  console.error('ERRO USER COMPLETO:', JSON.stringify(err.response?.data), err.code, err.message);
  return res.status(404).json({ error: 'Usuário não encontrado', detail: err.code });
}

      // 2. Consultar produtos e verificar estoque
      let total = 0;
      for (const item of items) {
        // Buscar produto
        let product;
        try {
          const resp = await axios.get(`${services.PRODUCT_SERVICE}/products/${item.product_id}`);
          product = resp.data;
        } catch {
          return res.status(404).json({ error: `Produto ${item.product_id} não encontrado` });
        }

        // Verificar estoque
        let inventory;
        try {
          const resp = await axios.get(`${services.INVENTORY_SERVICE}/inventory/${item.product_id}`);
          inventory = resp.data;
        } catch {
          return res.status(404).json({ error: `Estoque não encontrado para produto ${item.product_id}` });
        }

        if (inventory.quantity < item.quantity) {
          return res.status(400).json({
            error: `Estoque insuficiente para produto ${product.name}. Disponível: ${inventory.quantity}, Solicitado: ${item.quantity}`
          });
        }

        item.price = product.price;
        item.name = product.name;
        total += product.price * item.quantity;
      }

      // 3. Criar pedido com status CRIADO
      const order = await OrderModel.create({ user_id, items, total, status: 'CRIADO' });

      // 4. Processar pagamento
      let paymentResult;
      try {
        const resp = await axios.post(`${services.PAYMENT_SERVICE}/payments`, {
          order_id: order.id,
          amount: total
        });
        paymentResult = resp.data;
      } catch {
        await OrderModel.updateStatus(order.id, 'ERRO_PAGAMENTO');
        return res.status(500).json({ error: 'Erro ao processar pagamento' });
      }

      // 5. Atualizar status baseado no pagamento
      if (paymentResult.status === 'APROVADO') {
        await OrderModel.updateStatus(order.id, 'PAGO');
        // Dar baixa no estoque
        for (const item of items) {
          try {
            const invResp = await axios.get(`${services.INVENTORY_SERVICE}/inventory/${item.product_id}`);
            const newQty = invResp.data.quantity - item.quantity;
            await axios.put(`${services.INVENTORY_SERVICE}/inventory/${item.product_id}`, { quantity: newQty });
          } catch (e) {
            console.error('Erro ao atualizar estoque:', e.message);
          }
        }
        order.status = 'PAGO';
      } else {
        await OrderModel.updateStatus(order.id, 'CANCELADO');
        order.status = 'CANCELADO';
      }

      order.payment = paymentResult;
      res.status(201).json(order);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = OrderController;
