import { MessageCircle } from "lucide-react";
import { LIVE_CHATS } from "@/lib/data/support-demo";

export default function LiveChatsPage() {
  const activeCount = LIVE_CHATS.filter((c) => c.active).length;

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Live Chats</h1>
      <p className="text-gray-500 mb-6">{activeCount} active conversations right now.</p>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {LIVE_CHATS.map((chat) => (
          <button
            key={chat.id}
            className="w-full flex items-center gap-4 px-5 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 text-left"
          >
            <div className="w-10 h-10 rounded-full bg-brand-primary-light text-brand-primary-dark flex items-center justify-center text-xs font-bold flex-shrink-0">
              {chat.customerName.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-dark">{chat.customerName}</p>
              <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs text-gray-400">{chat.time}</p>
              {chat.active && (
                <span className="inline-flex items-center gap-1 text-[11px] text-green-600 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Active
                </span>
              )}
            </div>
            <MessageCircle className="w-4 h-4 text-gray-300 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
