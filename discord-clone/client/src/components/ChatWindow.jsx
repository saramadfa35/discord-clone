import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import socket from '../socket';
import { useAuth } from '../context/AuthContext';
import MessageInput from './MessageInput';

export default function ChatWindow({ channel }) {
  const [messages, setMessages] = useState([]);
  const { token, user } = useAuth();
  const bottomRef = useRef();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/messages/${channel._id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setMessages(res.data));

    socket.emit('joinChannel', channel._id);

    socket.on('newMessage', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => socket.off('newMessage');
  }, [channel._id, token]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (content) => {
    const msgData = {
      channelId: channel._id,
      content,
      username: user.username,
      sender: user.id,
    };
    await axios.post('http://localhost:5000/api/messages', msgData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    socket.emit('sendMessage', msgData);
  };

  return (
    <div className="chat-main">
      <div className="chat-header"># {channel.name}</div>
      <div className="messages-area">
        {messages.map((msg, i) => (
          <div key={i} className="message">
            <span className="msg-username">{msg.username || msg.sender?.username}</span>
            <span className="msg-content">{msg.content}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <MessageInput onSend={handleSend} />
    </div>
  );
}