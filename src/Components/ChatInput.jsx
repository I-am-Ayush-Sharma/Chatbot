import React from 'react';
import { getGeminiResponse } from '../gemini';
import './ChatInput.css';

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

export default ChatInput