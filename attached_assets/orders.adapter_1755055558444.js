// Minimal in-memory adapter; replace with your Drizzle queries.
// This keeps the route code clean and lets you swap implementations easily.
type Order = any;
type Payment = any;
type Shipment = any;
type Note = any;

const store = {
  orders: [] as Order[],
  items: [] as any[],
  payments: [] as Payment[],
  shipments: [] as Shipment[],
  notes: [] as Note[],
};

const uid = (p='id') => (p+'_'+Math.random().toString(36).slice(2,10)).toUpperCase();
const now = () => new Date();

export async function listOrders() {
  return store.orders.slice().sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function insertOrder({ userId, lines, voucherCents, shippingAddress, billingAddress }: any) {
  const dropshipSubtotal = (lines||[]).filter((l:any)=> (l.type||'dropship')==='dropship')
    .reduce((a:number,l:any)=> a + l.qty*l.priceCents, 0);
  const otherSubtotal = (lines||[]).filter((l:any)=> (l.type||'dropship')!=='dropship')
    .reduce((a:number,l:any)=> a + l.qty*l.priceCents, 0);
  const discountCents = Math.min(voucherCents||0, dropshipSubtotal);
  const subtotalCents = dropshipSubtotal + otherSubtotal;
  const shippingCents = 799;
  const taxCents = Math.floor((subtotalCents - discountCents + shippingCents) * 0.07);
  const totalCents = subtotalCents - discountCents + shippingCents + taxCents;

  const id = uid('ORD');
  const order = {
    id, userId, status:'created', paymentStatus:'pending', fulfillmentStatus:'unfulfilled',
    totals: { dropshipSubtotalCents:dropshipSubtotal, otherSubtotalCents:otherSubtotal, subtotalCents, discountCents, shippingCents, taxCents, totalCents },
    voucherCents, shippingAddress, billingAddress, createdAt: now(), updatedAt: now()
  };
  store.orders.push(order);
  for (const l of (lines||[])) {
    store.items.push({ id: uid('ITM'), orderId: id, ...l, lineTotalCents: l.qty*l.priceCents });
  }
  return order;
}

export async function getOrderWithRelations(orderId: string) {
  const order = store.orders.find(o=>o.id===orderId);
  if (!order) return null;
  const items = store.items.filter(i=>i.orderId===orderId);
  const payments = store.payments.filter(p=>p.orderId===orderId);
  const shipments = store.shipments.filter(s=>s.orderId===orderId);
  const notes = store.notes.filter(n=>n.orderId===orderId);
  return { order, items, payments, shipments, notes };
}

export async function addPayment(orderId: string, p: any) {
  store.payments.push({ id: uid('PAY'), orderId, createdAt: now(), ...p });
}

export async function addShipment(orderId: string, s: any) {
  store.shipments.push({ id: uid('SHP'), orderId, createdAt: now(), ...s });
}

export async function addNote(orderId: string, n: any) {
  store.notes.push({ id: uid('NOTE'), orderId, createdAt: now(), ...n });
}

export async function updateOrderStatus(orderId: string, patch: any) {
  const o = store.orders.find(o=>o.id===orderId);
  if (o) Object.assign(o, patch, { updatedAt: now() });
}
