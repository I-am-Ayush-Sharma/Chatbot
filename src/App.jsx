import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from './gemini';
import ReactMarkdown from "react-markdown";
import './App.css'


function ChatInput({ setMessages }) {
  const [inputText, setinputText] = React.useState("");
  function getValue(event) {
    setinputText(event.target.value);
  }

  async function newMessage() {
    if (!inputText.trim()) return;

    const userMsg = {
      message: inputText,
      sender: "user",
      id: crypto.randomUUID(),
    };

    const loadingId = crypto.randomUUID();

    const loadingMessage = {
      message: "Loading...",
      sender: "robot",
      id: loadingId,
    };

    setMessages((prev) => [...prev, userMsg, loadingMessage]);

    try {
      const response = await getGeminiResponse(inputText);

      const robotMsg = {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingId ? robotMsg : msg))
      );
    } catch (error) {
      console.error(error);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === loadingId
            ? {
              message: "Error getting response.",
              sender: "robot",
              id: crypto.randomUUID(),
            }
            : msg
        )
      );
    }
    setinputText("");
  }

  function send(e) {
    if (e.key === "Enter") {
      newMessage();
    }
    if (e.key === "Escape") {
      setinputText("");
    }
  }

  return (
    <div className="chat-input-box">
      <input
        placeholder="Enter your message..."
        onChange={getValue}
        onKeyDown={send}
        value={inputText}
        className="chat-input"
      />
      <button onClick={newMessage} className="send-btn">
        Send
      </button>
    </div>
  );
}

function ChatMessage({ sender, message, messageBoxRef }) {
  React.useEffect(() => {
    const containerElement = messageBoxRef.current;
    if (containerElement) {
      containerElement.scrollTop = containerElement.scrollHeight;
    }
  }, [message]);
  return (
    <div
      className={
        sender === "user" ? "user-message-box" : "bot-message-box"
      }
    >
      {sender === "robot" && (
        <img
          src="https://cdn.pixabay.com/photo/2017/03/31/23/11/robot-2192617_1280.png"
          alt="robot image"
          width="50"
        />
      )}
      <span
        className={sender === "user" ? "user-message" : "bot-message"}
      >
        {message === "Loading..." ? (
          <img
            src="https://media.tenor.com/On7kvXhzml4AAAAj/loading-gif.gif"
            width="30"
            alt="loading"
          />
        ) : (
          sender === "robot"
            ? <ReactMarkdown>{message}</ReactMarkdown>
            : message
        )}
      </span>
      {sender === "user" && (
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.wO515kybUMj6DlkXpzZ1uQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="user image"
          width="50"
        />
      )}
    </div>
  );
}

function ChatMessages({ messages, messageBoxRef }) {
  return messages.map((m) => (
    <ChatMessage
      key={m.id}
      sender={m.sender}
      message={m.message}
      messageBoxRef={messageBoxRef}
    />
  ));
}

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
