import React, { useState, useRef } from 'react';
import ChatInput from './Components/ChatInput.jsx';
import ChatMessages from './Components/ChatMessages.jsx';
import ChatMessage from './Components/ChatMessage.jsx'
import './App.css'

function App() {
  const [messages, setMessages] = useState([
    {
      id: crypto.randomUUID(),
      sender: "robot",
      message: "Hello! I am powered by Gemini 🚀",
    },
  ]);
  const messageBoxRef = useRef(null);
  return (
    <div className="app-container">
      <h1>Simple Chatbot Interface</h1>
      <div className="chat-messages-box" ref={messageBoxRef}>
        <ChatMessages messages={messages} messageBoxRef={messageBoxRef} />
      </div>
      <ChatInput setMessages={setMessages} />
    </div>
  );
}

export default App
