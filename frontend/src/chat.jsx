import { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaCog, FaMoon, FaSun } from 'react-icons/fa';

export default function Chat() {

    const [darkMode, setDarkMode] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey there! Welcome to the chat.", sender: "Ava", time: "12:30 PM" },
  ]);
  const [input, setInput] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const messagesEndRef = useRef(null);

  const handleSend = () => {
    if (input.trim() === '') return;
    const newMessage = {
      id: Date.now(),
      text: input,
      sender: 'You',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="h-screen flex items-center justify-center bg-gray-200 dark:bg-gray-900 transition-colors duration-300">
        <div className="w-full max-w-2xl h-[90vh] bg-white dark:bg-gray-800 rounded-xl shadow-lg flex flex-col overflow-hidden relative">
          {/* Header */}
          <div className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white dark:from-indigo-700 dark:to-purple-800">
            <div className="text-lg font-bold">Chat with Ava <span className="text-green-300 text-sm ml-2">● Online</span></div>
            <div className="flex gap-4 items-center">
              <button onClick={() => setDarkMode(!darkMode)} className="text-white hover:opacity-80 transition">
                {darkMode ? <FaSun /> : <FaMoon />}
              </button>
              <FaCog className="cursor-pointer hover:opacity-80 transition" />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            {messages.map((msg, index) => {
              const isUser = msg.sender === 'You';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    {msg.sender} • {msg.time}
                  </div>
                  <div
                    className={`px-4 py-2 max-w-[70%] rounded-2xl shadow-md text-sm transition-all duration-300
                    ${isUser
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100 rounded-bl-none'}`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white dark:bg-gray-800 flex items-center gap-3 border-t border-gray-300 dark:border-gray-700">
            <input
              type="text"
              className="flex-1 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition"
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
