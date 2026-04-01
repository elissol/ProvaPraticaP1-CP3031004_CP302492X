const PaymentModel = require('../models/paymentModel');

class PaymentController {

  // ✅ Criar pagamento
  static async process(req, res) {
    try {
      const { order_id, amount } = req.body;

      // 🔴 Validação básica (evita erro no banco)
      if (!order_id || !amount) {
        return res.status(400).json({ error: 'order_id e amount são obrigatórios' });
      }

      // Simulação de aprovação
      const status = amount <= 10000 ? 'APROVADO' : 'RECUSADO';

      const payment = await PaymentModel.create({
        order_id,
        amount,
        status
      });

      res.status(201).json(payment);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // ✅ Listar pagamentos (para funcionar no navegador)
  static async getAll(req, res) {
    try {
      const payments = await PaymentModel.getAll();
      res.json(payments);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = PaymentController;