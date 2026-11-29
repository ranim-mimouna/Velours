import {Outlet,NavLink,Link} from 'react-router-dom'; import {Home,Search,ShoppingBag,UserRound,LogOut,Plus,ShieldCheck} from 'lucide-react'; import {useAuth} from '../context/AuthContext';
export default function Shell(){const{user,logout}=useAuth();return <div className="app-shell"><aside className="sidebar"><Link className="brand" to="/app">
  <img
    src="/velours-logo.png"
    alt="Velours"
    className="brand-logo"
  />
  <span>VELOURS</span>
</Link><nav><NavLink to="/app"><Home/>Accueil</NavLink>{user.role==='client'&&<NavLink to="/nouvelle-demande"><Plus/>Nouvelle demande</NavLink>}{user.role==='seller'&&<NavLink to="/opportunites"><Search/>Opportunités</NavLink>}<NavLink to="/commandes"><ShoppingBag/>Commandes</NavLink><NavLink to="/profil"><UserRound/>Profil</NavLink>{user.role==='admin'&&<NavLink to="/admin"><ShieldCheck/>Administration</NavLink>}</nav><button className="sidebar-logout" onClick={logout}><LogOut/>Déconnexion</button></aside><main className="app-main"><header className="mobile-top"><Link className="brand" to="/app">
  <img
    src="/velours-logo.png"
    alt="Velours"
    className="brand-logo"
  />
  <span>VELOURS</span>
</Link></header><Outlet/><nav className="bottom-nav"><NavLink to="/app"><Home/><span>Accueil</span></NavLink>{user.role==='client'?<NavLink className="fab-mini" to="/nouvelle-demande"><Plus/><span>Créer</span></NavLink>:user.role==='seller'?<NavLink to="/opportunites"><Search/><span>Demandes</span></NavLink>:null}<NavLink to="/commandes"><ShoppingBag/><span>Commandes</span></NavLink><NavLink to="/profil"><UserRound/><span>Profil</span></NavLink></nav></main></div>}
