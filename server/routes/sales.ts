import { Router } from 'express';
import { storage } from '../storage';
import { z } from 'zod';

const router = Router();

// Utility function for generating IDs
const uid = (prefix = 'id') => (prefix + '_' + Math.random().toString(36).slice(2, 10)).toUpperCase();

// ===== METRICS AND REPORTS =====

router.get('/metrics', async (req, res) => {
  try {
    const metrics = await storage.getSalesMetrics();
    res.json(metrics);
  } catch (error) {
    console.error('Error getting sales metrics:', error);
    res.status(500).json({ error: 'Failed to get sales metrics' });
  }
});

router.get('/report/daily', async (req, res) => {
  try {
    const report = await storage.getSalesDailyReport();
    res.json(report);
  } catch (error) {
    console.error('Error getting daily report:', error);
    res.status(500).json({ error: 'Failed to get daily report' });
  }
});

// ===== ORDERS MANAGEMENT =====

// Admin: list all orders
router.get('/orders', async (req, res) => {
  try {
    const items = await storage.getSalesOrders();
    res.json({ items });
  } catch (error) {
    console.error('Error getting orders:', error);
    res.status(500).json({ error: 'Failed to get orders' });
  }
});

// Customer: my orders
router.get('/orders/me', async (req, res) => {
  try {
    const userId = (req.headers['x-user-id'] as string) || 'demo-user';
    const allOrders = await storage.getSalesOrders();
    const items = allOrders.filter(o => o.userId === userId);
    res.json({ items });
  } catch (error) {
    console.error('Error getting user orders:', error);
    res.status(500).json({ error: 'Failed to get user orders' });
  }
});

// Create order
router.post('/orders', async (req, res) => {
  try {
    const { userId, lines = [], voucherCents = 0, shippingAddress = {}, billingAddress = {} } = req.body || {};
    
    // Calculate totals
    const dropshipSubtotal = lines.filter((l: any) => (l.type || 'dropship') === 'dropship')
      .reduce((a: number, l: any) => a + l.qty * l.priceCents, 0);
    const otherSubtotal = lines.filter((l: any) => (l.type || 'dropship') !== 'dropship')
      .reduce((a: number, l: any) => a + l.qty * l.priceCents, 0);
    const discountCents = Math.min(voucherCents || 0, dropshipSubtotal);
    const subtotalCents = dropshipSubtotal + otherSubtotal;
    const shippingCents = 799;
    const taxCents = Math.floor((subtotalCents - discountCents + shippingCents) * 0.07);
    const totalCents = subtotalCents - discountCents + shippingCents + taxCents;

    // Create order data
    const orderData = {
      userId,
      status: 'created',
      paymentStatus: 'pending',
      fulfillmentStatus: 'unfulfilled',
      totals: {
        dropshipSubtotalCents: dropshipSubtotal,
        otherSubtotalCents: otherSubtotal,
        subtotalCents,
        discountCents,
        shippingCents,
        taxCents,
        totalCents
      },
      voucherCents,
      shippingAddress,
      billingAddress
    };

    // Create order items
    const items = lines.map((l: any) => ({
      productId: l.productId,
      productName: l.productName || l.name,
      qty: l.qty,
      priceCents: l.priceCents,
      type: l.type || 'dropship',
      lineTotalCents: l.qty * l.priceCents
    }));

    const order = await storage.createSalesOrder(orderData, items);
    res.json({ order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Order detail (with items/payments/shipments/notes)
router.get('/orders/:id', async (req, res) => {
  try {
    const data = await storage.getSalesOrder(req.params.id);
    if (!data) return res.status(404).json({ error: 'Not found' });
    res.json(data);
  } catch (error) {
    console.error('Error getting order detail:', error);
    res.status(500).json({ error: 'Failed to get order detail' });
  }
});

// Capture payment
router.post('/orders/:id/capture', async (req, res) => {
  try {
    const { method = 'stripe', amountCents, providerRef } = req.body || {};
    
    await storage.createPayment({
      orderId: req.params.id,
      method,
      amountCents,
      status: 'captured',
      providerRef,
      currency: 'USD'
    });
    
    await storage.updateSalesOrderStatus(req.params.id, {
      paymentStatus: 'captured',
      status: 'processing'
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error('Error capturing payment:', error);
    res.status(500).json({ error: 'Failed to capture payment' });
  }
});

// Refund
router.post('/orders/:id/refund', async (req, res) => {
  try {
    const { method = 'stripe', amountCents, providerRef } = req.body || {};
    
    await storage.createPayment({
      orderId: req.params.id,
      method,
      amountCents: -Math.abs(amountCents || 0),
      status: 'refunded',
      providerRef,
      currency: 'USD'
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error('Error processing refund:', error);
    res.status(500).json({ error: 'Failed to process refund' });
  }
});

// Ship
router.post('/orders/:id/ship', async (req, res) => {
  try {
    const { carrier = 'Manual', tracking = '' } = req.body || {};
    
    await storage.createShipment({
      orderId: req.params.id,
      carrier,
      tracking,
      status: 'shipped'
    });
    
    await storage.updateSalesOrderStatus(req.params.id, {
      fulfillmentStatus: 'shipped'
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error('Error shipping order:', error);
    res.status(500).json({ error: 'Failed to ship order' });
  }
});

// Complete
router.post('/orders/:id/complete', async (req, res) => {
  try {
    await storage.updateSalesOrderStatus(req.params.id, {
      status: 'completed'
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error('Error completing order:', error);
    res.status(500).json({ error: 'Failed to complete order' });
  }
});

// Notes
router.post('/orders/:id/notes', async (req, res) => {
  try {
    const { authorId, text, visibility = 'internal' } = req.body || {};
    
    await storage.createOrderNote({
      orderId: req.params.id,
      authorId,
      text,
      visibility
    });
    
    res.json({ ok: true });
  } catch (error) {
    console.error('Error adding order note:', error);
    res.status(500).json({ error: 'Failed to add order note' });
  }
});

// ===== RETURNS MANAGEMENT =====

// Customer creates return
router.post('/returns', async (req, res) => {
  try {
    const { orderId, userId, reason, lines = [] } = req.body || {};
    
    const returnData = await storage.createReturn({
      orderId,
      userId,
      reason,
      lines: JSON.stringify(lines),
      status: 'requested'
    });
    
    res.json({ id: returnData.id });
  } catch (error) {
    console.error('Error creating return:', error);
    res.status(500).json({ error: 'Failed to create return' });
  }
});

// Admin list returns
router.get('/returns', async (req, res) => {
  try {
    const items = await storage.getReturns();
    res.json({ items });
  } catch (error) {
    console.error('Error getting returns:', error);
    res.status(500).json({ error: 'Failed to get returns' });
  }
});

router.post('/returns/:id/approve', async (req, res) => {
  try {
    await storage.updateReturnStatus(parseInt(req.params.id), 'approved');
    res.json({ ok: true });
  } catch (error) {
    console.error('Error approving return:', error);
    res.status(500).json({ error: 'Failed to approve return' });
  }
});

router.post('/returns/:id/reject', async (req, res) => {
  try {
    await storage.updateReturnStatus(parseInt(req.params.id), 'rejected');
    res.json({ ok: true });
  } catch (error) {
    console.error('Error rejecting return:', error);
    res.status(500).json({ error: 'Failed to reject return' });
  }
});

router.post('/returns/:id/complete', async (req, res) => {
  try {
    await storage.updateReturnStatus(parseInt(req.params.id), 'completed');
    res.json({ ok: true });
  } catch (error) {
    console.error('Error completing return:', error);
    res.status(500).json({ error: 'Failed to complete return' });
  }
});

export default router;