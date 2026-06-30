import { useState, useRef, useEffect } from "react";
import { useSocket } from "../context/SocketContext";

const MessageInput = ({ activeRoom }) => {
  const [message, setMessage] = useState("");
  const { socket } = useSocket();
  const isTypingRef = useRef(false);
  const typingTimeoutRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [message]);

  const handleChange = (e) => {
    setMessage(e.target.value);
    if (!socket || !activeRoom) return;
    if (!isTypingRef.current) {
      isTypingRef.current = true;
      socket.emit("typing:start", { roomId: activeRoom._id });
    }
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      socket.emit("typing:stop", { roomId: activeRoom._id });
    }, 2000);
  };

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed || !socket || !activeRoom) return;
    socket.emit("message:send", { roomId: activeRoom._id, content: trimmed });
    clearTimeout(typingTimeoutRef.current);
    isTypingRef.current = false;
    socket.emit("typing:stop", { roomId: activeRoom._id });
    setMessage("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!activeRoom) return null;

  return (
    <div style={{padding:"12px 16px",background:"#161b22",borderTop:"1px solid #21262d"}}>
      <div style={{display:"flex",alignItems:"flex-end",gap:"12px",background:"#21262d",borderRadius:"12px",padding:"10px 14px",border:"1px solid #30363d"}}>
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={`Message #${activeRoom.name}`}
          rows={1}
          style={{flex:1,background:"transparent",color:"#e2e8f0",border:"none",outline:"none",resize:"none",fontSize:"14px",lineHeight:"1.5",maxHeight:"120px",fontFamily:"inherit"}}
        />
        <button onClick={handleSend} disabled={!message.trim()}
          style={{width:"32px",height:"32px",borderRadius:"8px",background: message.trim() ? "#7c6af7" : "#30363d",border:"none",cursor: message.trim() ? "pointer" : "not-allowed",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <svg width="14" height="14" fill="none" stroke="white" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
      <p style={{color:"#475569",fontSize:"11px",margin:"4px 0 0 4px"}}>Enter to send · Shift+Enter for new line</p>
    </div>
  );
};

export default MessageInput;