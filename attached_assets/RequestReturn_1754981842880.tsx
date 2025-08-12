import React, { useState } from 'react';
import { SalesAPI } from '../../lib/salesApi';

export default function RequestReturn(){
  const [orderId, setOrderId] = useState('');
  const [reason, setReason] = useState('');
  const [msg, setMsg] = useState('');
  return (
    <div className="p-6 space-y-3">
      <h2 className="text-xl font-semibold">Request a Return</h2>
      <input className="border rounded px-3 py-2 w-80" placeholder="Order ID" value={orderId} onChange={e=>setOrderId(e.target.value)} />
      <input className="border rounded px-3 py-2 w-80" placeholder="Reason" value={reason} onChange={e=>setReason(e.target.value)} />
      <button className="px-3 py-2 rounded bg-black text-white" onClick={async()=>{
        const r = await SalesAPI.returnsCreate({ orderId, reason });
        setMsg('Return created: '+ r.id);
      }}>Submit</button>
      {msg && <div className="text-sm text-green-700">{msg}</div>}
    </div>
  );
}
