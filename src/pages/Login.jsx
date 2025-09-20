import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setError('')
    try {
      const data = await api('/api/auth/login', { method:'POST', body:{ email, password } })
      localStorage.setItem('token', data.token)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth: 420, margin: '80px auto'}}>
        <h2>Admin - Delícias da Cássia</h2>
        <form onSubmit={submit}>
          <div style={{marginTop: 12}}>
            <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div style={{marginTop: 12}}>
            <input className="input" placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          {error && <p style={{color:'crimson'}}>{error}</p>}
          <div style={{marginTop: 12, display: 'flex', justifyContent:'space-between'}}>
            <button className="button" type="submit">Entrar</button>
          </div>
        </form>
      </div>
    </div>
  )
}
