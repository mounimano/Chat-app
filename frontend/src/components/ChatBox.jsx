import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";
import axios from "axios";
import MessageInput from "./MessageInput";

const ChatBox = ({ activeRoom }) => {
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { socket } = useSocket();
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!activeRoom) return;
    const fetchMessages = async () => {
      setLoading(true);
      setMessages([]);
      try {
        const { data } = await axios.get(`/api/messages/${activeRoom._id}`);
        setMessages(data);
      } catch (err) {
        console.error("Failed to fetch messages:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, [activeRoom?._id]);

  useEffect(() => {
    if (!socket || !activeRoom) return;
    socket.emit("room:join", { roomId: activeRoom._id });

    const handleNewMessage = (message) => setMessages((prev) => [...prev, message]);
    const handleTypingUpdate = ({ username, isTyping }) => {
      setTypingUsers((prev) => isTyping ? (prev.includes(username) ? prev : [...prev, username]) : prev.filter((u) => u !== username));
    };

    socket.on("message:new", handleNewMessage);
    socket.on("typing:update", handleTypingUpdate);

    return () => {
      socket.off("message:new", handleNewMessage);
      socket.off("typing:update", handleTypingUpdate);
      setTypingUsers([]);
    };
  }, [socket, activeRoom?._id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatTime = (dateStr) => new Date(dateStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const shouldShowHeader = (msgs, i) => {
    if (i === 0) return true;
    const prev = msgs[i - 1];
    const curr = msgs[i];
    return prev.sender._id !== curr.sender._id || (new Date(curr.createdAt) - new Date(prev.createdAt)) > 5 * 60 * 1000;
  };

  if (!activeRoom) return (
    <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",background:"#0d1117"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:"64px",marginBottom:"16px"}}>💬</div>
        <h2 style={{color:"#e2e8f0",fontSize:"20px",margin:"0 0 8px"}}>Select a room to start chatting</h2>
        <p style={{color:"#64748b",fontSize:"14px",margin:0}}>Choose a room from the sidebar</p>
      </div>
    </div>
  );

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:"#0d1117"}}>
      {/* Room header */}
      <div style={{padding:"16px 24px",borderBottom:"1px solid #21262d",background:"#161b22",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <span style={{fontSize:"24px"}}>{activeRoom.icon}</span>
          <div>
            <h2 style={{color:"white",margin:0,fontSize:"16px",fontWeight:"600"}}>{activeRoom.name}</h2>
            {activeRoom.description && <p style={{color:"#64748b",margin:0,fontSize:"12px"}}>{activeRoom.description}</p>}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
        {loading && (
          <div style={{display:"flex",justifyContent:"center",padding:"32px"}}>
            <div style={{width:"24px",height:"24px",border:"2px solid #7c6af7",borderTop:"2px solid transparent",borderRadius:"50%",animation:"spin 1s linear infinite"}} />
          </div>
        )}

        {!loading && messages.length === 0 && (
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",textAlign:"center"}}>
            <span style={{fontSize:"48px",marginBottom:"12px"}}>{activeRoom.icon}</span>
            <p style={{color:"#94a3b8",fontWeight:"500",margin:"0 0 4px"}}>Welcome to #{activeRoom.name}!</p>
            <p style={{color:"#64748b",fontSize:"14px",margin:0}}>Be the first to say something.</p>
          </div>
        )}

        {messages.map((msg, i) => {
          const showHeader = shouldShowHeader(messages, i);
          const isMe = msg.sender._id === user?._id;
          return (
            <div key={msg._id} style={{display:"flex",gap:"12px",padding:"4px 8px",borderRadius:"8px",marginTop: showHeader ? "16px" : "0"}}>
              <div style={{width:"32px",flexShrink:0,marginTop:"2px"}}>
                {showHeader && (
                  <div style={{width:"32px",height:"32px",borderRadius:"50%",background:msg.sender.avatarColor,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"12px",fontWeight:"600"}}>
                    {msg.sender.username[0].toUpperCase()}
                  </div>
                )}
              </div>
              <div style={{flex:1,minWidth:0}}>
                {showHeader && (
                  <div style={{display:"flex",alignItems:"baseline",gap:"8px",marginBottom:"2px"}}>
                    <span style={{fontSize:"14px",fontWeight:"600",color: isMe ? "#a89cf8" : "#e2e8f0"}}>
                      {msg.sender.username}{isMe && <span style={{color:"#64748b",fontWeight:"400",fontSize:"12px"}}> (you)</span>}
                    </span>
                    <span style={{fontSize:"11px",color:"#475569"}}>{formatTime(msg.createdAt)}</span>
                  </div>
                )}
                <p style={{color:"#cbd5e1",fontSize:"14px",margin:0,lineHeight:"1.6",wordBreak:"break-word"}}>{msg.content}</p>
              </div>
            </div>
          );
        })}

        {typingUsers.length > 0 && (
          <div style={{display:"flex",alignItems:"center",gap:"12px",padding:"4px 8px",marginTop:"8px"}}>
            <div style={{width:"32px",flexShrink:0}} />
            <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
              <div style={{display:"flex",gap:"3px"}}>
                {[0,1,2].map(i => <span key={i} style={{width:"6px",height:"6px",borderRadius:"50%",background:"#64748b",display:"inline-block",animation:`bounce 1s infinite ${i*150}ms`}} />)}
              </div>
              <span style={{fontSize:"12px",color:"#64748b"}}>{typingUsers.join(", ")} {typingUsers.length === 1 ? "is" : "are"} typing…</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <MessageInput activeRoom={activeRoom} />
    </div>
  );
};

export default ChatBox;