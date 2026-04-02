"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, MessageCircle, ArrowUp } from "lucide-react";

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  color: string;
}

const COLORS = [
  "from-indigo-500/20 to-purple-500/20",
  "from-fuchsia-500/20 to-pink-500/20",
  "from-cyan-500/20 to-blue-500/20",
  "from-emerald-500/20 to-teal-500/20",
  "from-orange-500/20 to-amber-500/20"
];

export default function MessageService() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 웹 앱 배포 후 생성된 URL을 여기에 입력하세요.
  const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbwsqltgNn0MeGzuwVLi3PC50K-t_Pbhe3KLm1yKUoW_sxHVCwaqMdh_JX8wTGd40KWR/exec"; 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const currentText = inputText;
    const newMessage: Message = {
      id: Math.random().toString(36).substring(7),
      text: currentText,
      timestamp: new Date(),
      color: COLORS[messages.length % COLORS.length]
    };

    setMessages([...messages, newMessage]);
    setInputText("");

    // Google Sheets 로 데이터 전송
    if (SHEET_API_URL) {
      try {
        await fetch(SHEET_API_URL, {
          method: 'POST',
          mode: 'no-cors', // GAS의 특성상 no-cors가 일반적입니다.
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message: currentText }),
        });
        console.log("Sheet saved successfully");
      } catch (error) {
        console.error("Failed to save to sheet:", error);
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-50 font-sans dark:bg-neutral-950 transition-colors duration-500">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-[120px]"
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-fuchsia-500/20 to-pink-500/20 blur-[120px] delay-1000"
        />
      </div>

      <div className="relative flex flex-col h-screen max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 px-2 z-10">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="p-2.5 rounded-2xl bg-white/50 dark:bg-white/10 glass border border-white/20 shadow-xl"
            >
              <MessageCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </motion.div>
            <h1 className="text-2xl font-black tracking-tight text-neutral-900 dark:text-neutral-50 drop-shadow-sm">
              Flow<span className="text-indigo-600 dark:text-indigo-400">Stack</span>
            </h1>
          </div>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full glass text-[10px] font-bold text-neutral-600 dark:text-neutral-300 border border-white/20 uppercase tracking-widest shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            LIVE FLOW
          </div>
        </header>

        {/* Message Container */}
        <div className="flex-1 overflow-y-auto px-2 pb-40 space-y-4 scrollbar-hide">
          <AnimatePresence initial={false}>
            {messages.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center h-full text-center space-y-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full"></div>
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-20 h-20 rounded-[28px] bg-white dark:bg-neutral-900 glass border border-white/40 flex items-center justify-center shadow-2xl"
                  >
                    <ArrowUp className="w-10 h-10 text-indigo-500" />
                  </motion.div>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">새로운 대화를 시작해보세요</h2>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">입력된 메세지는 하단에서 위로 쌓여 올라갑니다</p>
                </div>
              </motion.div>
            ) : (
              messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ scale: 1.01, translateY: -2 }}
                  layout
                  className="relative group p-6 rounded-[32px] glass border border-white/30 dark:border-white/5 overflow-hidden shadow-lg shadow-indigo-500/5"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${msg.color} opacity-40 group-hover:opacity-60 transition-opacity duration-500`}></div>
                  <div className="relative flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/20 dark:bg-white/10 flex items-center justify-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                          {index + 1}
                        </div>
                        <span className="text-[10px] font-black text-indigo-600/60 dark:text-indigo-400/60 tracking-[0.2em] uppercase">
                          MEMBER MESSAGE
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xl text-neutral-800 dark:text-neutral-100 font-semibold leading-relaxed tracking-tight">
                      {msg.text}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="absolute bottom-8 left-4 right-4 max-w-4xl mx-auto z-20">
          <motion.form 
            onSubmit={handleSubmit}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="group glass p-2 rounded-[36px] border border-white/40 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] focus-within:shadow-[0_20px_50px_rgba(99,102,241,0.15)] transition-all duration-500 flex items-center gap-3"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="메세지를 입력하세요..."
              className="flex-1 bg-transparent border-none focus:ring-0 px-6 py-5 text-neutral-900 dark:text-neutral-50 text-xl placeholder:text-neutral-400/70 outline-none font-medium"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={!inputText.trim()}
              className="p-5 rounded-[28px] bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-500 dark:hover:bg-indigo-400 disabled:bg-neutral-300 dark:disabled:bg-neutral-800 text-white transition-all duration-300 shadow-xl shadow-indigo-600/30 flex items-center justify-center"
            >
              <Send className="w-7 h-7" />
            </motion.button>
          </motion.form>
          <p className="text-center mt-5 text-[9px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-[0.3em] pointer-events-none">
            &copy; 2024 FLOWSTACK ENGINE &bull; ACCELERATED BY ANTIGRAVITY
          </p>
        </div>
      </div>


      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
