// In-memory returns adapter; swap to Drizzle later.
const store = { returns: [] as any[] };
const uid = (p='id') => (p+'_'+Math.random().toString(36).slice(2,10)).toUpperCase();
const now = () => new Date();

export async function createReturn({ orderId, userId, reason, lines }: any) {
  const id = uid('RMA');
  store.returns.push({ id, orderId, userId, reason, lines, status:'requested', createdAt: now() });
  return id;
}

export async function listReturns() {
  return store.returns.slice().sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function setReturnStatus(id: string, status: string) {
  const r = store.returns.find(x=>x.id===id);
  if (r) r.status = status;
}
