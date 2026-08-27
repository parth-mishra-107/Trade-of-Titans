import { FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api, getSession, setSession, Session } from '../lib/api';

export default function Login(){
  const existing=getSession();
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [loading,setLoading]=useState(false);
  const nav=useNavigate();

  if(existing){
    const destination=existing.role==='trading_center'?'/trading-center':`/${existing.role}`;
    return <Navigate to={destination} replace/>;
  }

  async function submit(e:FormEvent){
    e.preventDefault();
    setError('');
    setLoading(true);
    try{
      const s=await api<Session>('/auth/login',{method:'POST',body:JSON.stringify({username,password})});
      setSession(s);
      nav(s.role==='trading_center'?'/trading-center':`/${s.role}`);
    }catch(e){
      setError(e instanceof Error?e.message:'Login failed');
    }finally{
      setLoading(false);
    }
  }

  return <div className="tot-login-page">
    <div className="login-atmosphere" aria-hidden="true">
      <div className="world-sphere"><span/><span/><i/><i/></div>
      <div className="route route-a"/><div className="route route-b"/><div className="route route-c"/>
      <div className="titan-crest">T</div>
    </div>

    <div className="login-wrap">
      <div className="login-brand">
        <div className="login-emblem">T</div>
        <div>
          <small>GLOBAL STRATEGY SIMULATION</small>
          <h1>TRADE OF TITANS</h1>
        </div>
      </div>

      <section className="login-panel">
        <div className="login-panel-head">
          <span className="arena-tag"><i/> ARENA ACCESS</span>
          <h2>Enter the market.</h2>
          <p>Sign in with the credentials assigned to your country, the Trading Center, or the Admin team.</p>
        </div>

        <form onSubmit={submit}>
          <label>
            <span>Username</span>
            <input value={username} onChange={e=>setUsername(e.target.value)} autoComplete="username" placeholder="Enter your username" required/>
          </label>
          <label>
            <span>Password</span>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" placeholder="Enter your password" required/>
          </label>
          {error&&<div className="error-box">{error}</div>}
          <button className="button primary login-submit" disabled={loading}>
            {loading?'AUTHENTICATING…':'ENTER THE ARENA'}
            <span>→</span>
          </button>
        </form>

        <div className="login-meta">
          <span><b>01</b> Country</span>
          <span><b>02</b> Trading Center</span>
          <span><b>03</b> Admin</span>
        </div>
      </section>

      <div className="login-motto">
        <span>TRADE</span><i/> <span>ADAPT</span><i/> <span>RISE</span>
      </div>
    </div>
  </div>
}
