import React, { useEffect, useState } from 'react';
import { RewardsAPI } from '../../lib/api';

function cents(n:number){ return `$${(n/100).toFixed(2)}` }

export default function AccountRewardsAndTasks(){
  const [summary, setSummary] = useState<any>(null);
  const [amount, setAmount] = useState<number>(0);
  const [rqs, setRqs] = useState<any[]>([]);

  const load = async ()=>{
    const s = await RewardsAPI.me();
    setSummary(s);
    const list = await RewardsAPI.myRedemptions();
    setRqs(list.items||[]);
  };

  useEffect(()=>{ load(); },[]);

  const createVoucher = async ()=>{
    if (amount <= 0) return;
    await RewardsAPI.createVoucher(amount);
    setAmount(0);
    await load();
    alert('Voucher created.');
  };
  const requestCashout = async ()=>{
    if (amount <= 0) return;
    const email = prompt('Enter PayPal email for payout:');
    if (!email) return;
    await RewardsAPI.createRedemption({ type:'cash', amountCents: amount, target: { paypal_email: email }});
    setAmount(0);
    await load();
    alert('Cash-out requested.');
  };
  const requestGiftCard = async ()=>{
    if (amount <= 0) return;
    const brand = prompt('Enter gift card brand (e.g., Aveenix):') || 'Aveenix';
    await RewardsAPI.createRedemption({ type:'giftcard', amountCents: amount, target: { giftcard_brand: brand }});
    setAmount(0);
    await load();
    alert('Gift card requested.');
  };

  const available = summary ? summary.available : 0;

  return (
    <div className="p-6 space-y-6">
      <div className="rounded-2xl p-5 border">
        <h2 className="text-xl font-semibold">Rewards Balance</h2>
        <div className="mt-2 text-3xl">{cents(available)}</div>
        <div className="text-sm text-gray-500">
          Confirmed: {summary?cents(summary.confirmed):'-'} ·
          Pending: {summary?cents(summary.pending):'-'} ·
          Redeemed: {summary?cents(summary.redeemed):'-'}
        </div>
      </div>

      <div className="rounded-2xl p-5 border space-y-3">
        <h3 className="text-lg font-medium">Redeem</h3>
        <div className="flex items-center gap-3">
          <input type="number" className="border rounded px-3 py-2 w-40" value={amount} onChange={e=>setAmount(parseInt(e.target.value||'0'))} placeholder="Amount (cents)" />
          <button className="px-3 py-2 rounded bg-black text-white" onClick={createVoucher}>Voucher</button>
          <button className="px-3 py-2 rounded bg-black text-white" onClick={requestCashout}>Cash-out (PayPal)</button>
          <button className="px-3 py-2 rounded bg-black text-white" onClick={requestGiftCard}>Gift Card</button>
        </div>
        <div className="text-xs text-gray-500">* Vouchers & gift cards apply to dropship items. Fees may apply to cash-outs.</div>
      </div>

      <div className="rounded-2xl p-5 border">
        <h3 className="text-lg font-medium">Recent Redemptions</h3>
        <table className="mt-3 w-full text-sm">
          <thead><tr><th className="text-left">Type</th><th className="text-left">Amount</th><th className="text-left">Status</th><th className="text-left">Created</th></tr></thead>
          <tbody>
            {rqs.map((r,i)=>(
              <tr key={i} className="border-t">
                <td className="py-2">{r.type}</td>
                <td>{cents(r.amountCents)}</td>
                <td>{r.status}</td>
                <td>{new Date(r.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
