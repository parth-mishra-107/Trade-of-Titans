import { Navigate, Outlet } from 'react-router-dom';
import { getSession, Role } from '../lib/api';
export default function Protected({role}:{role?:Role}){const s=getSession(); if(!s)return <Navigate to="/login" replace/>; if(role&&s.role!==role)return <Navigate to={`/${s.role==='trading_center'?'trading-center':s.role}`} replace/>; return <Outlet/>}
