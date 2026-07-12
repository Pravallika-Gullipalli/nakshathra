import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, Sparkles, Leaf } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: "Namaste! Welcome to Nakshathra Organic. 🌿 I'm your wellness assistant. How can I help you find natural wellness solutions today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      text: textToSend,
      isBot: false,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot thinking/typing
    setTimeout(() => {
      const replyText = getBotResponse(textToSend);
      const botMessage: Message = {
        id: `msg-${Date.now()}-bot`,
        text: replyText,
        isBot: true,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 850);
  };

  const getBotResponse = (query: string): string => {
    const cleanQuery = query.toLowerCase().trim();

    if (cleanQuery.includes('product') || cleanQuery.includes('shop') || cleanQuery.includes('item') || cleanQuery.includes('buy') || cleanQuery.includes('categories')) {
      return "We offer premium handmade organic items across Skin Care, Hair Care, Healthy Foods, Herbal Products, Natural Powders, and Wellness Essentials! Scroll to our Products section to browse. 🌸";
    }
    if (cleanQuery.includes('order') || cleanQuery.includes('whatsapp') || cleanQuery.includes('purchase') || cleanQuery.includes('book')) {
      return "You can place orders or request custom batch hampers by messaging us on WhatsApp (+91 89858 23273) or using the Contact Form on this page. We'll be happy to assist you! 📦";
    }
    if (cleanQuery.includes('organic') || cleanQuery.includes('pure') || cleanQuery.includes('natural') || cleanQuery.includes('ingredient') || cleanQuery.includes('chemical')) {
      return "All Nakshathra products are 100% handmade, chemical-free, and prepared fresh in small batches at our homestead. We use pure heritage ingredients. 🌾";
    }
    if (cleanQuery.includes('hi') || cleanQuery.includes('hello') || cleanQuery.includes('hey') || cleanQuery.includes('namaste')) {
      return "Hello! Hope you're having a wonderful day. Let me know if you have questions about our organic blends, ordering process, or ingredients! 🌿";
    }
    if (cleanQuery.includes('thank') || cleanQuery.includes('thanks') || cleanQuery.includes('good')) {
      return "It's my pleasure! Have a happy and healthy day ahead. Let me know if there's anything else you need. 💚";
    }
    if (cleanQuery.includes('timing') || cleanQuery.includes('hour') || cleanQuery.includes('address') || cleanQuery.includes('location')) {
      return "We are a homestead brand based in Chennai. We prepare all wellness batches fresh on demand to ensure top quality. For custom queries or pickup requests, feel free to WhatsApp us directly! 🏡";
    }

    // Default Fallback
    return "That's a great question! I'm a basic helper assistant, but you can get immediate, personalized support directly from our founder on WhatsApp at +91 89858 23273! 💚";
  };

  const quickSuggestions = [
    "Browse Products",
    "How to Order?",
    "Are they organic?",
    "WhatsApp Support"
  ];

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion === "WhatsApp Support") {
      window.open("https://wa.me/918985823273", "_blank");
      return;
    }
    handleSend(suggestion);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary hover:bg-primary-hover text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer relative group transition-all duration-300"
        aria-label="Toggle AI Assistant"
      >
        <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping group-hover:hidden" />
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-18 right-0 w-[340px] sm:w-[380px] h-[500px] bg-white rounded-3xl shadow-2xl border border-primary/10 overflow-hidden flex flex-col z-50"
          >
            {/* Header */}
            <div className="bg-primary text-white p-4 flex items-center justify-between shadow-md">
              <div className="flex items-center space-x-3 text-left">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Bot size={20} className="text-secondary" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm leading-tight flex items-center">
                    Nakshathra AI
                    <Sparkles size={12} className="ml-1 text-secondary" />
                  </h4>
                  <p className="text-[10px] text-white/80 font-medium flex items-center mt-0.5">
                    <span className="w-1.5 h-1.5 bg-[#4ADE80] rounded-full mr-1 animate-pulse" />
                    Wellness Assistant
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream/10 no-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'} items-start space-x-2`}
                >
                  {msg.isBot && (
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1 flex-shrink-0">
                      <Leaf size={12} />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm text-left ${
                      msg.isBot
                        ? 'bg-softgreen/80 text-dark border border-primary/5 rounded-tl-sm'
                        : 'bg-primary text-white rounded-tr-sm'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span
                      className={`text-[9px] block text-right mt-1.5 ${
                        msg.isBot ? 'text-dark/40' : 'text-white/60'
                      }`}
                    >
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Bot Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Leaf size={12} className="animate-spin" />
                  </div>
                  <div className="bg-softgreen/80 border border-primary/5 rounded-2xl rounded-tl-sm px-4 py-3 flex space-x-1 items-center">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions */}
            <div className="px-4 py-2 bg-cream/5 border-t border-primary/5 flex flex-wrap gap-2 justify-start">
              {quickSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="bg-white hover:bg-primary/5 border border-primary/15 hover:border-primary text-dark hover:text-primary text-[11px] font-semibold px-2.5 py-1.5 rounded-full shadow-sm transition-all cursor-pointer"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-primary/10 flex items-center space-x-2 bg-white"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about products, orders..."
                className="flex-1 bg-cream/10 border border-primary/10 focus:border-primary rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary font-normal"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all cursor-pointer ${
                  input.trim() ? 'bg-primary hover:bg-primary-hover shadow-md' : 'bg-dark/20 cursor-not-allowed'
                }`}
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
