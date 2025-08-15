import { Message } from "../types/chat";

export default function ChatMessage({ message, isOwn }: { message: Message; isOwn: boolean }) {
  return (
    <div className={`p-2 my-1 rounded max-w-xs ${isOwn ? "bg-blue-500 text-white self-end" : "bg-gray-200"}`}>
      <p>{message.text}</p>
      {message.translatedText && (
        <p className="text-xs italic mt-1">({message.translatedText})</p>
      )}
    </div>
  );
}
