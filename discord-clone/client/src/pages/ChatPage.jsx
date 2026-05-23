import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';

export default function ChatPage() {
  const [channels, setChannels] = useState([]);
  const [activeChannel, setActiveChannel] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    axios.get('http://localhost:5000/api/channels', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setChannels(res.data);
      if (res.data.length > 0) setActiveChannel(res.data[0]);
    });
  }, [token]);

  return (
    <div className="chat-layout">
      <Sidebar
        channels={channels}
        activeChannel={activeChannel}
        setActiveChannel={setActiveChannel}
      />
      {activeChannel
        ? <ChatWindow channel={activeChannel} />
        : <div className="no-channel">Select a channel</div>
      }
    </div>
  );
}