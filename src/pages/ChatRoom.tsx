import { useChat } from "../hooks/useChat";
import { useAuth } from "../contexts/AuthContext";
import { useTranslation } from "../hooks/useTranslation";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

export default function ChatRoom() {
  const { messages, setMessages } = useChat();
  const { user } = useAuth();
  const { translate } = useTranslation();

  const sendMessage = async (text: string) => {
    if (!user) return;
    const translated = await translate(text, "es"); // example target: Spanish

    const newMsg = {
      id: Date.now().toString(),
      text,
      senderId: user.uid,
      senderName: user.displayName || "Anonymous",
      timestamp: Date.now(),
      translatedText: translated,
    };

    setMessages((prev) => [...prev, newMsg]);
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 p-4 overflow-y-auto flex flex-col">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} isOwn={msg.senderId === user?.uid} />
        ))}
      </div>
      <ChatInput onSend={sendMessage} />
    </div>
  );
}
