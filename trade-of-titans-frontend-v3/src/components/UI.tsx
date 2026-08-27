import type { ReactNode } from 'react';
export function Card({children,className=''}:{children:ReactNode;className?:string}){return <section className={`card ${className}`}>{children}</section>}
export function Stat({label,value,sub,tone=''}:{label:string;value:ReactNode;sub?:string;tone?:string}){return <div className={`stat ${tone}`}><span>{label}</span><strong>{value}</strong>{sub&&<small>{sub}</small>}</div>}
export function Badge({children,tone='neutral'}:{children:ReactNode;tone?:'good'|'warn'|'bad'|'neutral'|'accent'}){return <span className={`badge ${tone}`}>{children}</span>}
export function Empty({title,body}:{title:string;body:string}){return <div className="empty"><div className="empty-orbit">◎</div><b>{title}</b><p>{body}</p></div>}
export function PageGrid({children}:{children:ReactNode}){return <div className="page-grid">{children}</div>}
