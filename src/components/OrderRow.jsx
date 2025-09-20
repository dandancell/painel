import React from 'react'

export default function OrderRow({ order, onStatus }) {
  return (
    <tr>
      <td><b>{order.customerName}</b><br/><small>{order.customerPhone || '-'}</small></td>
      <td>{order.items.map((it, idx)=>(
        <div key={idx}>{it.qty}× {it.name}{it.size ? ` (${it.size})` : ''}</div>
      ))}</td>
      <td>R$ {(order.totalCents/100).toFixed(2)}</td>
      <td><span className="badge">{order.status}</span></td>
      <td>
        <select className="select" value={order.status} onChange={e=>onStatus(order._id, e.target.value)}>
          <option value="pending">Pendente</option>
          <option value="preparing">Preparação</option>
          <option value="ready">Pronto p/ retirada</option>
          <option value="delivered">Entregue</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </td>
      <td>{new Date(order.createdAt).toLocaleString()}</td>
    </tr>
  )
}
