import React, { useEffect, useState } from 'react';
import { SalesAPI } from '../../lib/salesApi';

export default function AdminReturns(){
  const [rows,setRows]=useState<any[]>([]);
  const load = async ()=>{ const d = await SalesAPI.returnsList(); setRows(d.items||[]); };
  useEffect(()=>{ load(); },[]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Returns / RMA</h2>
        <button className="px-2 py-1 rounded bg-black text-white" onClick={load}>Refresh</button>
      </div>
      <table className="w-full text-sm">
        <thead><tr><th className="text-left">RMA</th><th>Order</th><th>Status</th><th>Reason</th><th>Actions</th></tr></thead>
        <tbody>
          {rows.map((r:any)=>(
            <tr key={r.id} className="border-t">
              <td className="py-2">{r.id}</td>
              <td>{r.orderId}</td>
              <td>{r.status}</td>
              <td>{r.reason}</td>
              <td className="space-x-2">
                <button className="px-2 py-1 rounded bg-black text-white" onClick={()=>SalesAPI.returnsApprove(r.id).then(load)}>Approve</button>
                <button className="px-2 py-1 rounded bg-black text-white" onClick={()=>SalesAPI.returnsReject(r.id).then(load)}>Reject</button>
                <button className="px-2 py-1 rounded bg-black text-white" onClick={()=>SalesAPI.returnsComplete(r.id).then(load)}>Mark Complete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
