import React, {useEffect, useState} from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import {
  GraduationCap, Users, BookOpen, CalendarCheck2, ShieldCheck,
  Search, UserPlus, ArrowRight, LayoutDashboard, Trash2, Pencil,
  Mail, Phone, MapPin, LogIn, X
} from "lucide-react";
import "./styles.css";

const starterStudents = [
  {id: 1, name:"Aarav Sharma", roll:"IT001", course:"Information Technology", year:"3rd Year", email:"aarav@kc.edu", phone:"9876543210"},
  {id: 2, name:"Priya Patel", roll:"IT002", course:"Information Technology", year:"3rd Year", email:"priya@kc.edu", phone:"9876543211"},
  {id: 3, name:"Rohan Verma", roll:"CS014", course:"Computer Science", year:"2nd Year", email:"rohan@kc.edu", phone:"9876543212"},
  {id: 4, name:"Ananya Singh", roll:"CS021", course:"Computer Science", year:"2nd Year", email:"ananya@kc.edu", phone:"9876543213"}
];

function useStudents() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("kc_students");
    return saved ? JSON.parse(saved) : starterStudents;
  });
  useEffect(() => localStorage.setItem("kc_students", JSON.stringify(students)), [students]);
  return [students, setStudents];
}

function Navbar() {
  return <header className="navbar">
    <Link to="/" className="brand">
      <div className="brandIcon"><GraduationCap size={30}/></div>
      <div><strong>KC StudentHub</strong><span>Learn. Grow. Succeed.</span></div>
    </Link>
    <nav>
      <Link to="/" className="active">Home</Link>
      <Link to="/students">Students</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/attendance">Attendance</Link>
      <Link to="/about">About</Link>
    </nav>
    <div className="navRight">
      <div className="searchMini"><Search size={17}/><span>Search students...</span></div>
      <Link className="loginBtn" to="/students"><LogIn size={17}/> Login</Link>
    </div>
  </header>;
}

function Home() {
  return <div>
    <Navbar/>
    <section className="hero">
      <div className="heroText">
        <p className="eyebrow">WELCOME TO KC STUDENTHUB</p>
        <h1>Manage Students.<br/><span>Build Futures.</span></h1>
        <p className="heroSub">A simple and modern student management system to organize student records, courses and attendance in one place.</p>
        <div className="actions">
          <Link to="/students" className="primaryBtn"><Users size={19}/> Manage Students</Link>
          <Link to="/courses" className="outlineBtn"><BookOpen size={19}/> Explore Courses</Link>
        </div>
      </div>
      <div className="heroVisual">
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>
        <div className="studentCard">
          <div className="avatar"><GraduationCap size={48}/></div>
          <div><b>Student Dashboard</b><span>Academic Year 2026–27</span></div>
          <div className="miniStat"><strong>96%</strong><span>Attendance</span></div>
        </div>
        <div className="floating f1"><Users size={20}/><div><b>1,250+</b><small>Students</small></div></div>
        <div className="floating f2"><CalendarCheck2 size={20}/><div><b>92%</b><small>Attendance</small></div></div>
      </div>
    </section>

    <section className="features">
      <Feature icon={<Users/>} title="Student Records" text="Add, edit, search and manage student information easily."/>
      <Feature icon={<BookOpen/>} title="Course Management" text="Keep courses, departments and academic details organized."/>
      <Feature icon={<CalendarCheck2/>} title="Attendance" text="Track attendance and view simple academic summaries."/>
      <Feature icon={<ShieldCheck/>} title="Safe & Simple" text="Your data stays in the browser using local storage."/>
    </section>

    <section className="quick">
      <div><p className="eyebrow">QUICK ACCESS</p><h2>Everything you need, in one place.</h2></div>
      <Link to="/students" className="arrowLink">Open Dashboard <ArrowRight size={18}/></Link>
    </section>
    <footer>© 2026 KC StudentHub · Student Management System</footer>
  </div>
}

function Feature({icon,title,text}) {
  return <div className="feature"><div className="featureIcon">{icon}</div><div><h3>{title}</h3><p>{text}</p><i></i></div></div>
}

function Students() {
  const [students, setStudents] = useStudents();
  const [query,setQuery] = useState("");
  const [editing,setEditing] = useState(null);
  const [form,setForm] = useState({name:"",roll:"",course:"Information Technology",year:"3rd Year",email:"",phone:""});
  const filtered = students.filter(s => Object.values(s).join(" ").toLowerCase().includes(query.toLowerCase()));

  const openAdd = () => {setEditing("new"); setForm({name:"",roll:"",course:"Information Technology",year:"3rd Year",email:"",phone:""});}
  const edit = s => {setEditing(s.id); setForm({...s});}
  const save = e => {
    e.preventDefault();
    if(!form.name || !form.roll) return;
    if(editing==="new") setStudents([...students,{...form,id:Date.now()}]);
    else setStudents(students.map(s=>s.id===editing?{...form,id:editing}:s));
    setEditing(null);
  };
  const remove = id => { if(confirm("Delete this student?")) setStudents(students.filter(s=>s.id!==id)); };

  return <div className="page"><Navbar/>
    <main className="dashboard">
      <div className="pageHead"><div><p className="eyebrow">STUDENT MANAGEMENT</p><h1>Student Records</h1><p>Manage your student database quickly and easily.</p></div><button className="primaryBtn" onClick={openAdd}><UserPlus size={18}/> Add Student</button></div>
      <div className="stats">
        <Stat icon={<Users/>} value={students.length} label="Total Students"/>
        <Stat icon={<BookOpen/>} value="6" label="Active Courses"/>
        <Stat icon={<CalendarCheck2/>} value="92%" label="Avg. Attendance"/>
        <Stat icon={<GraduationCap/>} value="2026–27" label="Academic Year"/>
      </div>
      <div className="tableCard">
        <div className="tableTop"><h2>All Students</h2><div className="searchBox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, roll no..."/></div></div>
        <div className="tableWrap"><table><thead><tr><th>Student</th><th>Roll No.</th><th>Course</th><th>Year</th><th>Contact</th><th>Action</th></tr></thead>
        <tbody>{filtered.map(s=><tr key={s.id}><td><div className="person"><span>{s.name.charAt(0)}</span><b>{s.name}</b></div></td><td>{s.roll}</td><td>{s.course}</td><td><span className="pill">{s.year}</span></td><td>{s.email}</td><td><button className="iconBtn" onClick={()=>edit(s)}><Pencil size={16}/></button><button className="iconBtn danger" onClick={()=>remove(s.id)}><Trash2 size={16}/></button></td></tr>)}</tbody>
        </table></div>
      </div>
    </main>
    {editing && <div className="modalBg"><form className="modal" onSubmit={save}><button type="button" className="close" onClick={()=>setEditing(null)}><X/></button><h2>{editing==="new"?"Add Student":"Edit Student"}</h2>
      {["name","roll","email","phone"].map(k=><input key={k} required={k==="name"||k==="roll"} placeholder={k[0].toUpperCase()+k.slice(1)} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>)}
      <select value={form.course} onChange={e=>setForm({...form,course:e.target.value})}><option>Information Technology</option><option>Computer Science</option><option>Electronics</option><option>Mechanical Engineering</option></select>
      <select value={form.year} onChange={e=>setForm({...form,year:e.target.value})}><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select>
      <button className="primaryBtn" type="submit">Save Student</button>
    </form></div>}
  </div>
}
function Stat({icon,value,label}){return <div className="stat"><div className="statIcon">{icon}</div><div><b>{value}</b><span>{label}</span></div></div>}

function SimplePage({title,desc,icon}) {
 return <><Navbar/><main className="simple"><div className="simpleIcon">{icon}</div><p className="eyebrow">KC STUDENTHUB</p><h1>{title}</h1><p>{desc}</p><Link to="/students" className="primaryBtn">Open Student Dashboard <ArrowRight size={18}/></Link></main></>
}

function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/students" element={<Students/>}/><Route path="/courses" element={<SimplePage title="Courses" desc="View and organize academic courses and departments." icon={<BookOpen size={46}/>}/>}/><Route path="/attendance" element={<SimplePage title="Attendance" desc="Track student attendance with a clean and simple interface." icon={<CalendarCheck2 size={46}/>}/>}/><Route path="/about" element={<SimplePage title="About KC StudentHub" desc="A beginner-friendly React project designed for easy setup, demonstration and college practicals." icon={<GraduationCap size={46}/>}/>} /></Routes>}

createRoot(document.getElementById("root")).render(<BrowserRouter><App/></BrowserRouter>);