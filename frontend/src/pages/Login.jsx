import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/login", form);
      login({ _id: data._id, username: data.username, email: data.email, avatarColor: data.avatarColor }, data.token);
      navigate("/chat");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight:"100vh",background:"#0d1117",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px"}}>
      <div style={{width:"100%",maxWidth:"380px"}}>
        <div style={{textAlign:"center",marginBottom:"32px"}}>
          <div style={{fontSize:"48px",marginBottom:"12px"}}>💬</div>
          <h1 style={{color:"white",fontSize:"24px",fontWeight:"700",margin:"0"}}>Welcome back</h1>
          <p style={{color:"#64748b",marginTop:"8px"}}>Sign in to ChatApp</p>
        </div>
        <div style={{background:"#161b22",borderRadius:"16px",padding:"24px",border:"1px solid #21262d"}}>
          {error && <div style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.3)",color:"#f87171",padding:"12px",borderRadius:"8px",marginBottom:"16px",fontSize:"14px"}}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div style={{marginBottom:"16px"}}>
              <label style={{display:"block",color:"#94a3b8",fontSize:"14px",marginBottom:"6px"}}>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required
                style={{width:"100%",background:"#21262d",border:"1px solid #30363d",color:"white",borderRadius:"8px",padding:"10px 14px",fontSize:"14px",outline:"none",boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:"20px"}}>
              <label style={{display:"block",color:"#94a3b8",fontSize:"14px",marginBottom:"6px"}}>Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required
                style={{width:"100%",background:"#21262d",border:"1px solid #30363d",color:"white",borderRadius:"8px",padding:"10px 14px",fontSize:"14px",outline:"none",boxSizing:"border-box"}} />
            </div>
            <button type="submit" disabled={loading}
              style={{width:"100%",background:"#7c6af7",color:"white",border:"none",borderRadius:"8px",padding:"12px",fontSize:"14px",fontWeight:"600",cursor:"pointer"}}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
        <p style={{textAlign:"center",color:"#64748b",fontSize:"14px",marginTop:"16px"}}>
          No account? <Link to="/register" style={{color:"#7c6af7",textDecoration:"none",fontWeight:"500"}}>Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;