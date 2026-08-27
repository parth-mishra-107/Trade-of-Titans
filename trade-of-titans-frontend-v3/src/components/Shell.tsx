import type { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { clearSession, getSession } from '../lib/api';

const items={
 country:[['Overview','/country'],['Trade','/country/trade'],['Inventory','/country/inventory'],['Objectives','/country/objectives'],['My Trades','/country/trades'],['Market','/country/market']],
 trading_center:[['Command Desk','/trading-center'],['Pending Trades','/trading-center/pending'],['Trade Ledger','/trading-center/history'],['Market','/trading-center/market']],
 admin:[['Control Room','/admin'],['Game','/admin/game'],['Rounds','/admin/rounds'],['Countries','/admin/countries'],['Resources','/admin/resources'],['Inventory','/admin/inventory'],['Objectives','/admin/objectives'],['Crises','/admin/crises'],['Trades','/admin/trades'],['Rankings','/admin/rankings']]
} as const;

export default function Shell({children,title,eyebrow}:{children:ReactNode;title:string;eyebrow?:string}){
 const s=getSession()!; const nav=useNavigate();
 return <div className="app-shell">
   <aside className="sidebar">
    <div className="brand"><div className="brand-mark">T</div><div><b>TRADE OF TITANS</b><span>GLOBAL STRATEGY SIMULATION</span></div></div>
    <div className="role-chip">{s.role.replace('_',' ')}</div>
    <nav>{items[s.role].map(([label,path])=><NavLink key={path} end={path===`/${s.role==='trading_center'?'trading-center':s.role}`} to={path} className={({isActive})=>isActive?'active':''}><span className="nav-dot"/>{label}</NavLink>)}</nav>
    <div className="sidebar-bottom"><div className="world-mini"><div className="orbit o1"/><div className="orbit o2"/><div className="globe-core"/></div><button className="ghost danger" onClick={()=>{clearSession();nav('/login')}}>Sign out</button></div>
   </aside>
   <main className="workspace"><header className="topbar"><div><small>{eyebrow||'LIVE OPERATIONS'}</small><h1>{title}</h1></div><div className="top-actions"><span className="live-dot"/> SYSTEM ONLINE <span className="divider"/> <span className="clock">TRADE • ADAPT • RISE</span></div></header>{children}</main>
 </div>
}
