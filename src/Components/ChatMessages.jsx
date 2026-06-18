import ChatMessage from './ChatMessage.jsx';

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

export default ChatMessages