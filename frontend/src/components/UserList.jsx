import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";

const UserList = ({ users }) => {
  const { onlineUsers } = useSocket();
  const { user: currentUser } = useAuth();

  const isOnline = (userId) => onlineUsers.includes(userId.toString());

  const sortedUsers = [...users].sort((a, b) => {
    const aOnline = isOnline(a._id);
    const bOnline = isOnline(b._id);
    if (aOnline && !bOnline) return -1;
    if (!aOnline && bOnline) return 1;
    return a.username.localeCompare(b.username);
  });

  return (
    <div style={{width:"200px",background:"#161b22",borderLeft:"1px solid #21262d",display:"flex",flexDirection:"column",height:"100%",flexShrink:0}}>
      <div style={{padding:"16px",borderBottom:"1px solid #21262d"}}>
        <span style={{color:"#64748b",fontSize:"11px",fontWeight:"600",textTransform:"uppercase",letterSpacing:"0.05em"}}>
          Members — {onlineUsers.length} online
        </span>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"8px"}}>
        {sortedUsers.map((u) => {
          const online = isOnline(u._id);
          const isMe = u._id === currentUser?._id;
          return (
            <div key={u._id} style={{display:"flex",alignItems:"center",gap:"10px",padding:"8px",borderRadius:"8px"}}>
              <div style={{position:"relative",flexShrink:0}}>
                <div style={{width:"28px",height:"28px",borderRadius:"50%",background:u.avatarColor,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"12px",fontWeight:"600"}}>
                  {u.username[0].toUpperCase()}
                </div>
                <span style={{position:"absolute",bottom:"-1px",right:"-1px",width:"10px",height:"10px",borderRadius:"50%",border:"2px solid #161b22",background: online ? "#34d399" : "#475569"}} />
              </div>
              <div style={{overflow:"hidden"}}>
                <div style={{fontSize:"13px",fontWeight:"500",color: online ? "#e2e8f0" : "#64748b",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                  {u.username}{isMe && <span style={{color:"#64748b",fontSize:"11px"}}> (you)</span>}
                </div>
                <div style={{fontSize:"11px",color: online ? "#34d399" : "#475569"}}>{online ? "Online" : "Offline"}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UserList;