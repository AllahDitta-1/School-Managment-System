import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { 
  Search, 
  Send, 
  Paperclip, 
  MoreVertical, 
  Phone, 
  Video, 
  ArrowLeft,
  Check,
  CheckCheck,
  Smile,
  Image as ImageIcon
} from 'lucide-react';
import { useAuth } from '../../../store/AuthContext';
import { getMessageThreads, sendMessage } from '../../../api/communicationApi'; // Import API

const MessagesThreadsPage = () => {
  const { id: activeThreadId } = useParams(); // Get ID from URL
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const messagesEndRef = useRef(null);

  // State
  const [threads, setThreads] = useState([]);
  const [activeMessages, setActiveMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  // --- 1. FETCH THREADS (SIDEBAR) ---
  useEffect(() => {
    const fetchThreads = async () => {
      try {
        /* 
          ---------------------------------------------------------
          PHP INTEGRATION: FETCH THREADS
          ---------------------------------------------------------
          1. API Endpoint: /api/messages/get_threads.php
          2. Method: GET
          3. Params: ?user_id=${user.id}
          4. SQL: SELECT * FROM threads 
                  JOIN messages ON threads.last_message_id = messages.id 
                  WHERE user_1 = ? OR user_2 = ?
        */
        
        // Mock Data Call
        const data = await getMessageThreads(user?.role || 'admin');
        setThreads(data);
      } catch (error) {
        console.error("Failed to load chats");
      } finally {
        setLoading(false);
      }
    };
    fetchThreads();
  }, [user]);

  // --- 2. FETCH MESSAGES (CHAT WINDOW) ---
  useEffect(() => {
    if (!activeThreadId) return;

    // Simulate fetching messages for this specific thread
    setLoading(true);
    
    /* 
       ---------------------------------------------------------
       PHP INTEGRATION: FETCH CONVERSATION
       ---------------------------------------------------------
       1. API Endpoint: /api/messages/get_messages.php
       2. Method: GET
       3. Params: ?thread_id=${activeThreadId}
       4. SQL: SELECT * FROM messages WHERE thread_id = ? ORDER BY created_at ASC
    */

    setTimeout(() => {
      // MOCK MESSAGES DATA
      setActiveMessages([
        { id: 1, sender: 'them', text: "Hello, how are you?", time: "10:00 AM", status: 'read' },
        { id: 2, sender: 'me', text: "I'm good! Just checking the schedule.", time: "10:02 AM", status: 'read' },
        { id: 3, sender: 'them', text: "The schedule was updated yesterday.", time: "10:05 AM", status: 'read' },
        { id: 4, sender: 'them', text: "Do you need the file?", time: "10:05 AM", status: 'read' },
      ]);
      setLoading(false);
    }, 300);

  }, [activeThreadId]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages]);


  // --- HANDLERS ---

  const handleThreadClick = (threadId) => {
    // Smart Navigation: Keeps you in the correct portal
    const basePath = location.pathname.split('/').slice(0, -1).join('/') || '/messages'; // Fallback
    
    // Check if we are in a portal or main dashboard to construct URL correctly
    let targetUrl = "";
    if (location.pathname.includes('/portal/student')) targetUrl = `/portal/student/messages/${threadId}`;
    else if (location.pathname.includes('/portal/parent')) targetUrl = `/portal/parent/messages/${threadId}`;
    else targetUrl = `/messages/${threadId}`;

    navigate(targetUrl);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: 'me',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    // Optimistic Update (Show immediately)
    setActiveMessages(prev => [...prev, newMessage]);
    setInputText("");

    /* 
       ---------------------------------------------------------
       PHP INTEGRATION: SEND MESSAGE
       ---------------------------------------------------------
       1. API Endpoint: /api/messages/send.php
       2. Method: POST
       3. Body: { thread_id: activeThreadId, sender_id: user.id, content: inputText }
       4. SQL: INSERT INTO messages (...) VALUES (...)
    */
    
    await sendMessage({ content: inputText });
  };

  // Find active user details
  const activeThreadData = threads.find(t => t.id.toString() === activeThreadId);

  // Filter List
  const filteredThreads = threads.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-6rem)] bg-white rounded-2xl shadow-sm border border-slate-200 flex overflow-hidden">
      
      {/* ---------------------------------------------------- */}
      {/* SIDEBAR (Thread List) */}
      {/* ---------------------------------------------------- */}
      <div className={`w-full md:w-80 lg:w-96 flex flex-col border-r border-slate-200 bg-slate-50 ${activeThreadId ? 'hidden md:flex' : 'flex'}`}>
        
        {/* Sidebar Header */}
        <div className="p-4 bg-white border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search messages..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none"
            />
          </div>
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
            {['All', 'Unread', 'Groups', 'Archived'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setFilter(tab.toLowerCase())}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap
                  ${filter === tab.toLowerCase() ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}
                `}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredThreads.map((thread) => (
            <div 
              key={thread.id}
              onClick={() => handleThreadClick(thread.id)}
              className={`
                flex items-center gap-3 p-4 cursor-pointer transition-colors border-b border-slate-100 last:border-0
                ${activeThreadId === thread.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : 'hover:bg-white border-l-4 border-l-transparent'}
              `}
            >
              <div className="relative shrink-0">
                {thread.avatar ? (
                  <img src={thread.avatar} alt={thread.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-white flex items-center justify-center font-bold text-lg">
                    {thread.name.charAt(0)}
                  </div>
                )}
                {/* Online Status Dot */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className={`text-sm truncate ${activeThreadId === thread.id ? 'font-bold text-indigo-900' : 'font-semibold text-slate-700'}`}>
                    {thread.name}
                  </h4>
                  <span className="text-[10px] text-slate-400 shrink-0">{thread.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-slate-500 truncate w-32">{thread.msg}</p>
                  {thread.unread > 0 && (
                    <span className="flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full">
                      {thread.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* ---------------------------------------------------- */}
      {/* CHAT WINDOW (Right Pane) */}
      {/* ---------------------------------------------------- */}
      <div className={`flex-1 flex flex-col bg-[#FDFDFD] ${!activeThreadId ? 'hidden md:flex' : 'flex'}`}>
        
        {activeThreadId && activeThreadData ? (
          <>
            {/* Header */}
            <div className="h-16 px-6 border-b border-slate-200 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-3">
                {/* Back Button (Mobile) */}
                <button 
                  onClick={() => navigate(-1)} 
                  className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full"
                >
                  <ArrowLeft size={20} />
                </button>
                
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                  {activeThreadData.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{activeThreadData.name}</h3>
                  <p className="text-xs text-emerald-500 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Online
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <button className="p-2 hover:bg-slate-100 rounded-full transition"><Phone size={20} /></button>
                <button className="p-2 hover:bg-slate-100 rounded-full transition"><Video size={20} /></button>
                <button className="p-2 hover:bg-slate-100 rounded-full transition"><MoreVertical size={20} /></button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
              {activeMessages.map((msg) => {
                const isMe = msg.sender === 'me';
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div 
                      className={`
                        max-w-[75%] md:max-w-[60%] px-4 py-3 rounded-2xl text-sm shadow-sm relative group
                        ${isMe 
                          ? 'bg-indigo-600 text-white rounded-br-none' 
                          : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                        }
                      `}
                    >
                      <p className="leading-relaxed">{msg.text}</p>
                      <div className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${isMe ? 'text-indigo-200' : 'text-slate-400'}`}>
                        <span>{msg.time}</span>
                        {isMe && (
                           msg.status === 'read' ? <CheckCheck size={14} /> : <Check size={14} />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-200">
              <div className="flex items-end gap-2 max-w-4xl mx-auto">
                <button type="button" className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition">
                  <Paperclip size={20} />
                </button>
                <button type="button" className="hidden sm:block p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition">
                   <ImageIcon size={20} />
                </button>
                
                <div className="flex-1 bg-slate-100 rounded-xl flex items-center px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:bg-white transition-all">
                   <input 
                      type="text" 
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Type your message..."
                      className="w-full bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400"
                   />
                   <button type="button" className="text-slate-400 hover:text-yellow-500 transition">
                      <Smile size={20} />
                   </button>
                </div>

                <button 
                  type="submit" 
                  disabled={!inputText.trim()}
                  className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200 transition-all active:scale-95"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Empty State (No chat selected) */
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-slate-50/50">
             <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
                <Send size={40} className="text-indigo-600 ml-2" />
             </div>
             <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome to Messages</h2>
             <p className="text-slate-500 max-w-sm">
                Select a conversation from the sidebar to start chatting with teachers, parents, or administrators.
             </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default MessagesThreadsPage;