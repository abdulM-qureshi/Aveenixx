import React, { useEffect, useState } from 'react';
import { RewardsAPI } from '../../../src/lib/api';

function cents(n:number){ return `$${(n/100).toFixed(2)}` }

export default function SalesRewardsTracking(){
  const [sum,setSum]=useState<any>(null);
  const [rows,setRows]=useState<any[]>([]);

  const load = async ()=>{
    const s = await RewardsAPI.adminSummary();
    setSum(s);
    const r = await RewardsAPI.adminRedemptions();
    setRows(r.items||[]);
  };
  useEffect(()=>{ load(); },[]);

  return (
    <div className="p-6 space-y-6">
      <div className="rounded-2xl p-5 border grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><div className="text-sm text-gray-500">Total</div><div className="text-2xl">{sum?cents(sum.total):'-'}</div></div>
        <div><div className="text-sm text-gray-500">Confirmed</div><div className="text-2xl">{sum?cents(sum.confirmed):'-'}</div></div>
        <div><div className="text-sm text-gray-500">Redeemed</div><div className="text-2xl">{sum?cents(sum.redeemed):'-'}</div></div>
        <div><div className="text-sm text-gray-500">Outstanding</div><div className="text-2xl">{sum?cents(sum.outstanding):'-'}</div></div>
      </div>

      <div className="rounded-2xl p-5 border">
        <h3 className="text-lg font-medium">Payouts Queue</h3>
        <table className="mt-3 w-full text-sm">
          <thead><tr><th className="text-left">ID</th><th>Type</th><th>Amount</th><th>Status</th><th>Provider</th><th>Actions</th></tr></thead>
          <tbody>
            {rows.map((r:any)=>(
              <tr key={r.id} className="border-t">
                <td className="py-2">{r.id}</td>
                <td>{r.type}</td>
                <td>{cents(r.amountCents)}</td>
                <td>{r.status}</td>
                <td>{r.provider}</td>
                <td className="space-x-2">
                  <button className="px-2 py-1 rounded bg-black text-white" onClick={async()=>{ await RewardsAPI.approve(r.id); await load(); }}>Approve</button>
                  <button className="px-2 py-1 rounded bg-black text-white" onClick={async()=>{ await RewardsAPI.reject(r.id); await load(); }}>Reject</button>
                  <button className="px-2 py-1 rounded bg-black text-white" onClick={async()=>{ const ref = prompt('Provider Ref (optional)')||''; await RewardsAPI.markPaid(r.id, ref); await load(); }}>Mark Paid</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
