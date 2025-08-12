import React, { useEffect, useState } from 'react';
import { SalesAPI } from '../../lib/salesApi';

function cents(n:number){ return `$${(n/100).toFixed(2)}` }

export default function AdminOrders(){
  const [rows,setRows]=useState<any[]>([]);
  const [sel,setSel]=useState<any>(null);
  const load = async ()=>{ const d = await SalesAPI.listOrders(); setRows(d.items||[]); };
  const open = async (id:string)=>{ const d = await SalesAPI.orderDetail(id); setSel(d); };
  useEffect(()=>{ load(); },[]);

  return (
    <div className="p-6 grid grid-cols-12 gap-6">
      <div className="col-span-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Orders</h2>
          <button className="px-2 py-1 rounded bg-black text-white" onClick={load}>Refresh</button>
        </div>
        <table className="w-full text-sm">
          <thead><tr><th className="text-left">Order</th><th>Date</th><th>Payment</th><th>Fulfillment</th><th>Total</th></tr></thead>
          <tbody>
            {rows.map((o:any)=>(
              <tr key={o.id} className="border-t cursor-pointer hover:bg-gray-50" onClick={()=>open(o.id)}>
                <td className="py-2">{o.id}</td>
                <td>{new Date(o.createdAt).toLocaleString()}</td>
                <td>{o.paymentStatus}</td>
                <td>{o.fulfillmentStatus}</td>
                <td>{cents(o.totals?.totalCents||0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="col-span-6">
        {sel ? (
          <div className="rounded-2xl border p-4 space-y-2">
            <div className="text-lg font-medium">Order {sel.order.id}</div>
            <div className="text-sm text-gray-600">User: {sel.order.userId}</div>
            <div className="text-sm">Payment: {sel.order.paymentStatus} · Fulfillment: {sel.order.fulfillmentStatus}</div>
            <div className="text-sm">Total: {cents(sel.order.totals?.totalCents||0)}</div>
            <div className="space-x-2 mt-2">
              <button className="px-3 py-2 rounded bg-black text-white" onClick={async()=>{ await SalesAPI.capture(sel.order.id); open(sel.order.id); }}>Capture</button>
              <button className="px-3 py-2 rounded bg-black text-white" onClick={async()=>{ const c=prompt('Carrier?')||'Manual'; const t=prompt('Tracking?')||''; await SalesAPI.ship(sel.order.id,c,t); open(sel.order.id); }}>Mark Shipped</button>
              <button className="px-3 py-2 rounded bg-black text-white" onClick={async()=>{ const a=parseInt(prompt('Refund cents?')||'0'); if(!a) return; await SalesAPI.refund(sel.order.id,a); open(sel.order.id); }}>Refund</button>
              <button className="px-3 py-2 rounded bg-black text-white" onClick={async()=>{ await SalesAPI.complete(sel.order.id); open(sel.order.id); }}>Complete</button>
            </div>
            <div className="mt-3">
              <div className="font-medium">Items</div>
              <ul className="list-disc ml-5 text-sm">
                {(sel.items||[]).map((it:any, i:number)=>(
                  <li key={i}>{it.title} × {it.qty} — {cents(it.lineTotalCents||0)}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : <div className="text-sm text-gray-500">Select an order to view details.</div>}
      </div>
    </div>
  );
}
