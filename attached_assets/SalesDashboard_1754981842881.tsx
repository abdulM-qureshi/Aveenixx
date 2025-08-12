import React, { useEffect, useState } from 'react';
import { SalesAPI } from '../../lib/salesApi';

function cents(n:number){ return `$${(n/100).toFixed(2)}` }

export default function SalesDashboard(){
  const [m,setM]=useState<any>(null);
  const [daily,setDaily]=useState<any>({rows:[]});
  useEffect(()=>{ SalesAPI.metrics().then(setM); SalesAPI.daily().then(setDaily); },[]);
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="rounded-2xl p-5 border"><div className="text-sm text-gray-500">Revenue (30d)</div><div className="text-2xl">{m?cents(m.totalRevenueCents):'-'}</div></div>
        <div className="rounded-2xl p-5 border"><div className="text-sm text-gray-500">Orders</div><div className="text-2xl">{m?m.totalOrders:'-'}</div></div>
        <div className="rounded-2xl p-5 border"><div className="text-sm text-gray-500">Avg Order</div><div className="text-2xl">{m?cents(m.avgOrderCents):'-'}</div></div>
        <div className="rounded-2xl p-5 border"><div className="text-sm text-gray-500">Active Customers</div><div className="text-2xl">{m?m.activeCustomers:'-'}</div></div>
        <div className="rounded-2xl p-5 border"><div className="text-sm text-gray-500">Conversion</div><div className="text-2xl">{m?(m.conversionRate+'%'):'-'}</div></div>
      </div>
      <div className="rounded-2xl p-5 border">
        <div className="text-lg font-medium mb-2">Daily Revenue</div>
        <ul className="text-sm">
          {daily.rows.map((r:any)=>(
            <li key={r.date} className="border-t py-1 flex justify-between"><span>{r.date}</span><span>{cents(r.cents)}</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
