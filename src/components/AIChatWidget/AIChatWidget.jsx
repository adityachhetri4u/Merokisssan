import { useState, useRef, useEffect } from 'react';
import { useAIChat } from '../../hooks/useAIAdvisory';
import { FiMessageCircle, FiX, FiSend, FiTrash2 } from 'react-icons/fi';

const AIChatWidget = ({ farmContext = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, loading, sendMessage, clearChat } = useAIChat(farmContext);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput('');
    await sendMessage(msg);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    'What should I do about my crops today?',
    'When should I irrigate next?',
    'What\'s the pest risk this week?',
    'Best time to sell my harvest?',
  ];

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-leaf-400/50 bg-[#0a2540] shadow-lg shadow-leaf-500/20 transition-all hover:scale-110 hover:border-leaf-300/70 hover:shadow-leaf-400/30"
          aria-label="Open AI Chat"
        >
          <FiMessageCircle size={24} className="text-leaf-100" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#66f7bc] text-[9px] font-bold text-[#042040]">
            AI
          </span>
        </button>
      )}

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[380px] flex-col overflow-hidden rounded-2xl border border-leaf-500/40 bg-[#061e35] shadow-2xl shadow-leaf-900/40">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-leaf-500/30 bg-[#0a2540] px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#66f7bc]/15 text-[#66f7bc]">
                <FiMessageCircle size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-leaf-100">MeroKissan AI</h3>
                <p className="text-[10px] text-leaf-300">Farming Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                className="rounded-lg p-1.5 text-leaf-300 transition hover:bg-leaf-900/50 hover:text-leaf-100"
                aria-label="Clear chat"
              >
                <FiTrash2 size={14} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-leaf-300 transition hover:bg-leaf-900/50 hover:text-leaf-100"
                aria-label="Close chat"
              >
                <FiX size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3">
            <div className="space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-leaf-600/30 text-leaf-100'
                        : 'border border-leaf-500/20 bg-leaf-900/30 text-leaf-100'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-xl border border-leaf-500/20 bg-leaf-900/30 px-3 py-2">
                    <div className="flex items-center gap-1">
                      <div className="h-2 w-2 animate-bounce rounded-full bg-leaf-400" style={{ animationDelay: '0ms' }} />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-leaf-400" style={{ animationDelay: '150ms' }} />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-leaf-400" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick actions (show only at start) */}
            {messages.length <= 1 && (
              <div className="mt-3 space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.1em] text-leaf-300">Quick questions</p>
                {quickActions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="block w-full rounded-lg border border-leaf-500/25 bg-leaf-900/20 px-3 py-1.5 text-left text-[11px] text-leaf-200 transition hover:border-leaf-400/40 hover:bg-leaf-900/35 hover:text-leaf-100"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-leaf-500/30 bg-[#0a2540] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about your farm..."
                className="flex-1 rounded-lg border border-leaf-500/30 bg-leaf-900/25 px-3 py-2 text-xs text-leaf-100 placeholder-leaf-400 outline-none transition focus:border-leaf-400/50"
                disabled={loading}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#66f7bc]/15 text-[#66f7bc] transition hover:bg-[#66f7bc]/25 disabled:opacity-40"
                aria-label="Send message"
              >
                <FiSend size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatWidget;
