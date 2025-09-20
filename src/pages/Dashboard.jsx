import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import { api } from '../api'
import OrderRow from '../components/OrderRow'

export default function Dashboard() {
  const nav = useNavigate()
  const [orders, setOrders] = useState([])
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'))
  const [status, setStatus] = useState('')
  const [q, setQ] = useState('')
  const [metrics, setMetrics] = useState(null)
  const token = localStorage.getItem('token')

  useEffect(()=>{
    if(!token) nav('/login')
  }, [token])

  async function load() {
    const params = new URLSearchParams()
    if(status) params.set('status', status)
    if(q) params.set('q', q)
    const data = await api('/api/orders?'+params.toString(), { auth:true })
    setOrders(data)
    const m = await api('/api/metrics/daily-sales?date='+date, { auth:true })
    setMetrics(m)
  }

  useEffect(()=>{ load() }, [status, q, date])

  async function changeStatus(id, s) {
    await api('/api/orders/'+id+'/status', { method:'PATCH', body:{ status: s }, auth:true })
    await load()
  }

  function logout() {
    localStorage.removeItem('token')
    nav('/login')
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2>Painel de Pedidos</h2>
          <button className="button" onClick={logout}>Sair</button>
        </div>
        <div className="row" style={{marginTop:12}}>
          <select className="select" value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">Todos os status</option>
            <option value="pending">Pendente</option>
            <option value="preparing">Preparação</option>
            <option value="ready">Pronto p/ retirada</option>
            <option value="delivered">Entregue</option>
            <option value="cancelled">Cancelado</option>
          </select>
          <input className="input" placeholder="Buscar por nome ou telefone" value={q} onChange={e=>setQ(e.target.value)} />
          <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
          <button className="button" onClick={load}>Atualizar</button>
        </div>
      </div>

      {metrics && (
        <div className="card">
          <b>Vendas do dia {metrics.date}</b>
          <div style={{marginTop:8}}>Pedidos: {metrics.ordersCount}</div>
          <div>Total: R$ {metrics.totalBRL}</div>
        </div>
      )}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Itens</th>
              <th>Total</th>
              <th>Status</th>
              <th>Alterar</th>
              <th>Criado em</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => <OrderRow key={o._id} order={o} onStatus={changeStatus} />)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
