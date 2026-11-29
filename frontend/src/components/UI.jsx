import {img} from '../api'; export const Avatar=({user,size=44})=><div className="avatar" style={{width:size,height:size}}>{user?.avatar?<img src={img(user.avatar)}/>:<span>{(user?.firstName||user?.seller?.businessName||'V')[0]}</span>}</div>;
export const Status=({value})=><span className={`status status-${value}`}>{String(value||'').replaceAll('_',' ')}</span>;
export function Empty({title,text,action}){return <div className="empty"><div className="empty-glyph">✦</div><h3>{title}</h3><p>{text}</p>{action}</div>}
export const Money=({value})=><>{Number(value||0).toLocaleString('fr-FR')} DT</>;
