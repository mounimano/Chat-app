import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import UserList from "../components/UserList";

const Chat = () => {
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await axios.get("/api/messages/rooms");
        setRooms(data);
        if (data.length > 0) setActiveRoom(data[0]);
      } catch (err) {
        console.error("Failed to fetch rooms:", err);
      }
    };
    fetchRooms();
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axios.get("/api/auth/users");
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      }
    };
    fetchUsers();
  }, []);

  const handleCreateRoom = async (name, description) => {
    try {
      const { data } = await axios.post("/api/messages/rooms", { name, description });
      setRooms((prev) => [...prev, data]);
      setActiveRoom(data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create room");
    }
  };

  return (
    <div style={{display:"flex",height:"100vh",overflow:"hidden",background:"#0d1117"}}>
      <Sidebar rooms={rooms} activeRoom={activeRoom} onRoomSelect={setActiveRoom} onCreateRoom={handleCreateRoom} />
      <ChatBox activeRoom={activeRoom} />
      <UserList users={users} />
    </div>
  );
};

export default Chat;