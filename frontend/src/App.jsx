import React, { useEffect, useState } from "react";
import { Routes, Route, NavLink, Navigate, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, DoorOpen, MessageSquareWarning, CreditCard, ClipboardCheck, UserRound, Bell, LogOut, Menu, X } from "lucide-react";
import api from "./services/api";

const nav = [
  ["/", "Dashboard", LayoutDashboard],
  ["/students", "Students", Users],
  ["/rooms", "Rooms", DoorOpen],
  ["/complaints", "Complaints", MessageSquareWarning],
  ["/fees", "Fees", CreditCard],
  ["/attendance", "Attendance", ClipboardCheck],
  ["/visitors", "Visitors", UserRound],
  ["/notices", "Notices", Bell]
];

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("hostel_user") || "null"));
  const login = (u, token) => { localStorage.setItem("hostel_token", token); localStorage.setItem("hostel_user", JSON.stringify(u)); setUser(u); };
  const logout = () => { localStorage.clear(); setUser(null); };
  return user ? <Shell user={user} logout={logout} /> : <Login onLogin={login} />;
}

function Login({onLogin}) {
  const [form, setForm] = useState({email:"admin@hostel.com", password:"admin123"});
  const [error, setError] = useState("");
  const submit = async e => {
    e.preventDefault(); setError("");
    try { const r = await api.post("/auth/login", form); onLogin(r.data.user, r.data.token); }
    catch(e){ setError(e.response?.data?.message || "Login failed"); }
  };
  return <div className="login-wrap"><form className="login-card" onSubmit={submit}>
    <div className="logo">🏠</div><h1>Smart Hostel</h1><p>Management System</p>
    <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
    <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
    {error && <div className="error">{error}</div>}<button>Sign in</button>
    <small>Create your first admin with POST /api/auth/register.</small>
  </form></div>;
}

function Shell({user, logout}) {
  const [open,setOpen]=useState(false);
  return <div className="app">
    <aside className={open?"sidebar open":"sidebar"}><div className="brand"><span>🏠</span><b>Smart Hostel</b><button className="close" onClick={()=>setOpen(false)}><X/></button></div>
      <div className="userbox"><div className="avatar">{user.name?.[0]?.toUpperCase()}</div><div><b>{user.name}</b><small>{user.role}</small></div></div>
      <nav>{nav.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"} onClick={()=>setOpen(false)}><Icon size={18}/>{label}</NavLink>)}</nav>
      <button className="logout" onClick={logout}><LogOut size={18}/>Logout</button>
    </aside>
    <main><header><button className="hamb" onClick={()=>setOpen(true)}><Menu/></button><div><b>Hostel Administration</b><small>Manage your campus from one place</small></div><div className="top-user">● {user.role}</div></header>
      <div className="content"><Routes>
        <Route path="/" element={<Dashboard/>}/><Route path="/students" element={<ResourcePage title="Students" endpoint="students" fields={["name","rollNo","email","phone","course","year"]}/>}/>
        <Route path="/rooms" element={<ResourcePage title="Rooms" endpoint="rooms" fields={["roomNumber","block","floor","capacity","type"]}/>}/>
        <Route path="/complaints" element={<ResourcePage title="Complaints" endpoint="complaints" fields={["student","title","description","category","priority"]}/>}/>
        <Route path="/fees" element={<ResourcePage title="Fees" endpoint="fees" fields={["student","amount","type","status","dueDate"]}/>}/>
        <Route path="/attendance" element={<ResourcePage title="Attendance" endpoint="attendance" fields={["student","date","status"]}/>}/>
        <Route path="/visitors" element={<ResourcePage title="Visitors" endpoint="visitors" fields={["student","visitorName","relation","phone","purpose"]}/>}/>
        <Route path="/notices" element={<ResourcePage title="Notices" endpoint="notices" fields={["title","message","audience"]}/>}/>
        <Route path="*" element={<Navigate to="/"/>}/>
      </Routes></div>
    </main>
  </div>;
}

function Dashboard(){
  const [s,setS]=useState(null);
  const [notices,setNotices]=useState([]);
  useEffect(()=>{ Promise.all([api.get("/dashboard/stats"),api.get("/notices")]).then(([a,b])=>{setS(a.data);setNotices(b.data.slice(0,4))}).catch(()=>{}); },[]);
  const cards=s ? [["Active Students",s.students,"👥"],["Total Rooms",s.rooms,"🚪"],["Open Complaints",s.complaints,"🛠️"],["Pending Fees",s.pendingFees,"💳"]] : [];
  return <><div className="page-head"><div><h1>Dashboard</h1><p>Overview of hostel operations</p></div></div>
    <div className="stats">{cards.map(c=><div className="stat" key={c[0]}><span>{c[2]}</span><div><b>{c[1]}</b><small>{c[0]}</small></div></div>)}</div>
    <div className="grid2"><section className="panel"><h2>Room Occupancy</h2>{s&&<><div className="big">{s.occupied}<small> / {s.capacity} beds occupied</small></div><div className="bar"><i style={{width:`${s.capacity?Math.round(s.occupied/s.capacity*100):0}%`}}/></div><p>{s.availableBeds} beds available</p></>}</section>
    <section className="panel"><h2>Latest Notices</h2>{notices.length?notices.map(n=><div className="notice" key={n._id}><b>{n.title}</b><p>{n.message}</p></div>):<p>No notices yet.</p>}</section></div>
  </>;
}

function ResourcePage({title,endpoint,fields}){
  const [data,setData]=useState([]); const [form,setForm]=useState({});
  const load=()=>api.get("/"+endpoint).then(r=>setData(r.data)).catch(()=>setData([]));
  useEffect(load,[]);
  const add=async e=>{e.preventDefault(); try{await api.post("/"+endpoint,form);setForm({});load();}catch(err){alert(err.response?.data?.message||"Could not save");}};
  const label=x=>x.replace(/([A-Z])/g," $1").replace(/^./,c=>c.toUpperCase());
  return <><div className="page-head"><div><h1>{title}</h1><p>Manage {title.toLowerCase()} records</p></div></div>
    <section className="panel form-panel"><h2>Add {title.slice(0,-1)}</h2><form className="formgrid" onSubmit={add}>{fields.map(f=><input key={f} placeholder={label(f)} value={form[f]||""} onChange={e=>setForm({...form,[f]:e.target.value})}/>)}<button>Add record</button></form></section>
    <section className="panel table-wrap"><table><thead><tr>{fields.map(f=><th key={f}>{label(f)}</th>)}</tr></thead><tbody>{data.map(x=><tr key={x._id}>{fields.map(f=><td key={f}>{typeof x[f]==="object"&&x[f] ? (x[f].name||x[f].rollNo||x[f].roomNumber||"—") : String(x[f]??"—")}</td>)}</tr>)}</tbody></table>{!data.length&&<div className="empty">No records found.</div>}</section>
  </>;
}
export default App;
