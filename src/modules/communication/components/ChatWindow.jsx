import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Search, MoreVertical, 
  Phone, Video, Paperclip, Smile 
} from 'lucide-react';

// --- MOCK DATA ---
const CONTACTS = [
  { id: 1, name: 'Mr. Robert', role: 'Teacher', lastMsg: 'Please submit the assignment.', time: '10:30 AM', online: true },
  { id: 2, name: 'Admin Office', role: 'Staff', lastMsg: 'Fee receipt generated.', time: 'Yesterday', online: false },
  { id: 3, name: 'Dr. Sarah', role: 'Teacher', lastMsg: 'Class is rescheduled.', time: 'Mon', online: true },
];

const INITIAL_MESSAGES = [
  { id: 1, sender: 'them', text: 'Hello, are you available?', time: '10:00 AM' },
  { id: 2, sender: 'me', text: 'Yes sir, how can I help?', time: '10:02 AM' },
  { id: 3, sender: 'them', text: 'Please submit the assignment by tomorrow.', time: '10:05 AM' },
];

const ChatWindow = () => {
  const [activeChat, setActiveChat] = useState(CONTACTS[0]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      sender: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, msg]);
    setNewMessage('');

    // Simulate Reply
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now()+1,
        sender: 'them',
        text: 'Received, thank you.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  return (
    <div className="flex h-[600px] bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden font-sans">
      
      {/* --- LEFT: CONTACT LIST --- */}
      <div className="w-80 border-r border-slate-100 flex flex-col bg-slate-50/30">
        
        {/* Search */}
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-300 transition-colors"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto">
          {CONTACTS.map(contact => (
            <div 
              key={contact.id}
              onClick={() => setActiveChat(contact)}
              className={`p-4 flex items-center gap-3 cursor-pointer transition-colors border-b border-slate-50 ${activeChat.id === contact.id ? 'bg-indigo-50 border-indigo-50' : 'hover:bg-slate-50'}`}
            >
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                  {contact.name.charAt(0)}
                </div>
                {contact.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h4 className={`text-sm font-bold truncate ${activeChat.id === contact.id ? 'text-indigo-900' : 'text-slate-900'}`}>{contact.name}</h4>
                  <span className="text-[10px] text-slate-400">{contact.time}</span>
                </div>
                <p className={`text-xs truncate ${activeChat.id === contact.id ? 'text-indigo-600' : 'text-slate-500'}`}>{contact.lastMsg}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- RIGHT: CHAT AREA --- */}
      <div className="flex-1 flex flex-col bg-white relative">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center shadow-sm z-10 bg-white/80 backdrop-blur-md sticky top-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              {activeChat.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{activeChat.name}</h3>
              <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                {activeChat.online ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>
          <div className="flex gap-2 text-slate-400">
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors"><Phone size={20}/></button>
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors"><Video size={20}/></button>
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors"><MoreVertical size={20}/></button>
          </div>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`
                  max-w-[70%] px-4 py-3 rounded-2xl shadow-sm text-sm
                  ${msg.sender === 'me' 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-white text-slate-700 rounded-bl-none border border-slate-100'}
                `}
              >
                <p>{msg.text}</p>
                <span className={`text-[10px] block mt-1 text-right ${msg.sender === 'me' ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex items-center gap-2">
          <button type="button" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Paperclip size={20}/></button>
          <input 
            type="text" 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all placeholder:text-slate-400"
          />
          <button type="button" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Smile size={20}/></button>
          <button 
            type="submit" 
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all transform active:scale-95"
          >
            <Send size={18} />
          </button>
        </form>

      </div>

    </div>
  );
};

export default ChatWindow;