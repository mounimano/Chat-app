import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";

const Sidebar = ({ rooms, activeRoom, onRoomSelect, onCreateRoom }) => {
  const { user, logout } = useAuth();
  const { isConnected } = useSocket();
  const [showForm, setShowForm] = useState(false);
  const [newRoom, setNewRoom] = useState({ name: "", description: "" });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newRoom.name.trim()) return;
    onCreateRoom(newRoom.name.trim(), newRoom.description.trim());
    setNewRoom({ name: "", description: "" });
    setShowForm(false);
  };

  return (
    <div style={{width:"240px",background:"#161b22",borderRight:"1px solid #21262d",display:"flex",flexDirection:"column",height:"100%",flexShrink:0}}>
      {/* Header */}
      <div style={{padding:"16px",borderBottom:"1px solid #21262d"}}>
        <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
          <span style={{fontSize:"20px"}}>💬</span>
          <h1 style={{color:"white",fontSize:"16px",fontWeight:"700",margin:0}}>ChatApp</h1>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"6px",marginTop:"4px"}}>
          <span style={{width:"8px",height:"8px",borderRadius:"50%",background:isConnected?"#34d399":"#f87171",display:"inline-block"}} />
          <span style={{color:"#64748b",fontSize:"12px"}}>{isConnected ? "Connected" : "Reconnecting…"}</span>
        </div>
      </div>

      {/* Rooms */}
      <div style={{flex:1,overflowY:"auto",padding:"8px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"4px 8px 8px"}}>
          <span style={{color:"#64748b",fontSize:"11px",fontWeight:"600",textTransform:"uppercase",letterSpacing:"0.05em"}}>Rooms</span>
          <button onClick={() => setShowForm(!showForm)} style={{background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:"18px",lineHeight:1}}>+</button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} style={{padding:"8px",marginBottom:"8px"}}>
            <input type="text" placeholder="Room name" value={newRoom.name} onChange={(e) => setNewRoom(p => ({...p, name: e.target.value}))}
              style={{width:"100%",background:"#21262d",border:"1px solid #30363d",color:"white",borderRadius:"6px",padding:"6px 10px",fontSize:"13px",outline:"none",boxSizing:"border-box",marginBottom:"6px"}} autoFocus maxLength={30} />
            <input type="text" placeholder="Description (optional)" value={newRoom.description} onChange={(e) => setNewRoom(p => ({...p, description: e.target.value}))}
              style={{width:"100%",background:"#21262d",border:"1px solid #30363d",color:"white",borderRadius:"6px",padding:"6px 10px",fontSize:"13px",outline:"none",boxSizing:"border-box",marginBottom:"8px"}} maxLength={100} />
            <div style={{display:"flex",gap:"6px"}}>
              <button type="submit" style={{flex:1,background:"#7c6af7",color:"white",border:"none",borderRadius:"6px",padding:"6px",fontSize:"12px",fontWeight:"600",cursor:"pointer"}}>Create</button>
              <button type="button" onClick={() => setShowForm(false)} style={{flex:1,background:"#21262d",color:"#94a3b8",border:"none",borderRadius:"6px",padding:"6px",fontSize:"12px",cursor:"pointer"}}>Cancel</button>
            </div>
          </form>
        )}

        {rooms.map((room) => (
          <button key={room._id} onClick={() => onRoomSelect(room)}
            style={{width:"100%",display:"flex",alignItems:"center",gap:"10px",padding:"10px",borderRadius:"8px",border:"none",cursor:"pointer",textAlign:"left",
              background: activeRoom?._id === room._id ? "#21262d" : "transparent",
              color: activeRoom?._id === room._id ? "white" : "#94a3b8"}}>
            <span style={{fontSize:"16px"}}>{room.icon}</span>
            <div style={{overflow:"hidden"}}>
              <div style={{fontWeight:"500",fontSize:"14px",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{room.name}</div>
              {room.description && <div style={{fontSize:"11px",color:"#64748b",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{room.description}</div>}
            </div>
          </button>
        ))}
      </div>

      {/* User profile */}
      <div style={{borderTop:"1px solid #21262d",padding:"12px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
            <div style={{width:"32px",height:"32px",borderRadius:"50%",background:user?.avatarColor,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"14px",fontWeight:"600"}}>
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div>
              <div style={{color:"white",fontSize:"13px",fontWeight:"500"}}>{user?.username}</div>
              <div style={{color:"#34d399",fontSize:"11px"}}>● Online</div>
            </div>
          </div>
          <button onClick={logout} title="Sign out" style={{background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:"16px"}}>⏏</button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;