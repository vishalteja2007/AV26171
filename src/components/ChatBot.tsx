'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, BookOpen, Brain, HelpCircle } from 'lucide-react';
import { ChatMessage } from '@/lib/types';
import { getAIResponse, generateChatMessage } from '@/lib/ai';

interface ChatBotProps {
  role: 'student' | 'teacher';
}

const quickActions = {
  student: [
    { label: 'Study Plan', icon: <BookOpen size={14} />, prompt: 'Create a study plan for me' },
    { label: 'Quiz Me', icon: <Brain size={14} />, prompt: 'Give me a quiz' },
    { label: 'Explain', icon: <HelpCircle size={14} />, prompt: 'Explain a concept' },
    { label: 'Resources', icon: <Sparkles size={14} />, prompt: 'Recommend learning resources' },
  ],
  teacher: [
    { label: 'Performance', icon: <BookOpen size={14} />, prompt: 'Show class performance insights' },
    { label: 'At-Risk', icon: <Brain size={14} />, prompt: 'Predict weak students' },
    { label: 'Report', icon: <HelpCircle size={14} />, prompt: 'Generate a class report' },
    { label: 'Strategy', icon: <Sparkles size={14} />, prompt: 'Suggest mentorship strategies' },
  ],
};

export default function ChatBot({ role }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    generateChatMessage(
      role === 'student'
        ? "Hi! 👋 I'm your AI Learning Assistant. I can help you with study plans, explain concepts, generate quizzes, and more. What would you like to explore today?"
        : "Hello! 👋 I'm your AI Teaching Assistant. I can provide performance insights, predict at-risk students, and suggest strategies. How can I help?",
      'assistant'
    ),
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg = generateChatMessage(text, 'user');
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = await getAIResponse(text, role);
    const assistantMsg = generateChatMessage(response, 'assistant');
    setIsTyping(false);
    setMessages(prev => [...prev, assistantMsg]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="chat-float-btn"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isOpen ? { rotate: 0 } : { rotate: 0 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <MessageSquare size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-float-window glass-card-static"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: 'var(--gradient-primary)',
              borderRadius: 'var(--border-radius) var(--border-radius) 0 0',
            }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Sparkles size={18} color="white" />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'white' }}>AI Assistant</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
                  Powered by AdaptLearn AI
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="chat-messages no-scrollbar" style={{ flex: 1 }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`chat-bubble ${msg.role}`}>
                  {msg.content}
                </div>
              ))}
              {isTyping && (
                <div className="typing-indicator">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div style={{
              padding: '8px 16px',
              display: 'flex',
              gap: 6,
              flexWrap: 'wrap',
              borderTop: '1px solid var(--border-color)',
            }}>
              {quickActions[role].map((action) => (
                <button
                  key={action.label}
                  onClick={() => sendMessage(action.prompt)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '6px 10px',
                    borderRadius: 20,
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-tertiary)',
                    color: 'var(--text-secondary)',
                    fontSize: 11,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                    fontFamily: 'inherit',
                  }}
                >
                  {action.icon}
                  {action.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="chat-input-area">
              <input
                type="text"
                className="chat-input"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="btn btn-primary"
                style={{
                  padding: '10px',
                  borderRadius: '50%',
                  width: 40,
                  height: 40,
                  opacity: !input.trim() || isTyping ? 0.5 : 1,
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
