import React from 'react';
import ReactMarkdown from "react-markdown";
import './ChatMessage.css';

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

export default ChatMessage