import axios from 'axios';
const API = (import.meta as any)?.env?.VITE_API_BASE_URL || (window as any).API_BASE_URL || 'http://localhost:4000/api';
const headers = { 'x-user-id': 'demo-user' }; // replace with real auth

export const RewardsAPI = {
  me: () => axios.get(`${API}/rewards/me`, { headers }).then(r=>r.data),
  createVoucher: (amountCents:number) => axios.post(`${API}/rewards/me/vouchers`, { amountCents }, { headers }).then(r=>r.data),
  createRedemption: (payload:any) => axios.post(`${API}/rewards/me/redemptions`, payload, { headers }).then(r=>r.data),
  myRedemptions: () => axios.get(`${API}/rewards/me/redemptions`, { headers }).then(r=>r.data),

  adminSummary: () => axios.get(`${API}/admin/rewards/summary`).then(r=>r.data),
  adminRedemptions: () => axios.get(`${API}/admin/redemptions`).then(r=>r.data),
  approve: (id:number) => axios.post(`${API}/admin/redemptions/${id}/approve`).then(r=>r.data),
  reject: (id:number) => axios.post(`${API}/admin/redemptions/${id}/reject`).then(r=>r.data),
  markPaid: (id:number, providerRef:string) => axios.post(`${API}/admin/redemptions/${id}/mark-paid`, { providerRef }).then(r=>r.data),
};
