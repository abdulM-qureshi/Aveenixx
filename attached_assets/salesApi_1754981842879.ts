import axios from 'axios';
const API = (import.meta as any)?.env?.VITE_SALES_API || (window as any).SALES_API || 'http://localhost:4200/api';
const headers = { 'x-user-id': 'demo-user' };

export const SalesAPI = {
  // Orders
  createOrder: (payload:any)=> axios.post(`${API}/orders`, payload).then(r=>r.data),
  listOrders: ()=> axios.get(`${API}/orders`).then(r=>r.data),
  myOrders: ()=> axios.get(`${API}/orders/me`, { headers }).then(r=>r.data),
  orderDetail: (id:string)=> axios.get(`${API}/orders/${id}`).then(r=>r.data),
  capture: (id:string)=> axios.post(`${API}/orders/${id}/capture`).then(r=>r.data),
  ship: (id:string, carrier:string, tracking:string)=> axios.post(`${API}/orders/${id}/ship`, { carrier, tracking }).then(r=>r.data),
  complete: (id:string)=> axios.post(`${API}/orders/${id}/complete`).then(r=>r.data),
  refund: (id:string, amountCents:number)=> axios.post(`${API}/orders/${id}/refund`, { amountCents }).then(r=>r.data),
  note: (id:string, text:string)=> axios.post(`${API}/orders/${id}/notes`, { text }).then(r=>r.data),

  // Returns
  returnsList: ()=> axios.get(`${API}/returns`).then(r=>r.data),
  returnsCreate: (payload:any)=> axios.post(`${API}/returns`, payload).then(r=>r.data),
  returnsApprove: (id:string)=> axios.post(`${API}/returns/${id}/approve`).then(r=>r.data),
  returnsReject: (id:string)=> axios.post(`${API}/returns/${id}/reject`).then(r=>r.data),
  returnsComplete: (id:string)=> axios.post(`${API}/returns/${id}/complete`).then(r=>r.data),

  // Sales
  metrics: ()=> axios.get(`${API}/sales/metrics`).then(r=>r.data),
  daily: ()=> axios.get(`${API}/sales/report/daily`).then(r=>r.data),
};
