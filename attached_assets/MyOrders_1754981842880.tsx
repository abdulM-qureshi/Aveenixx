import React, { useEffect, useState } from 'react';
import { SalesAPI } from '../../lib/salesApi';
function cents(n:number){ return `$${(n/100).toFixed(2)}` }

export default function MyOrders(){
  const [rows,setRows]=useState<any[]>([]);
  useEffect(()=>{ SalesAPI.myOrders().then(d=>setRows(d.items||[])); },[]);
  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">My Orders</h2>
      <table className="mt-3 w-full text-sm">
        <thead><tr><th className="text-left">Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
        <tbody>
          {rows.map((o:any)=>(
            <tr key={o.id} className="border-t">
              <td className="py-2">{o.id}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
              <td>{o.fulfillmentStatus}</td>
              <td>{cents(o.totals?.totalCents||0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
