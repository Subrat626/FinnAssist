import { useEffect, useRef, useState } from 'react';
import type { Message } from '../Types';
import { getAssistantResponse } from '../api/mockService';
import MessageBubble from './MessageBubble';
import SuggestionPills from './SuggestionPills';
import InputBar from './InputBar';
import { useTypingEffect } from '../hooks/useTypingEffect';
import sampleData from '../api/sample-conversations-api-response.json';

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'sys_1',
      role: 'assistant',
      text: 'Hello! I can analyze your spending and suggest budgets. Ask me anything.',
      createdAt: new Date().toISOString(),
    },
  ]);

    const shuffled = sampleData.conversations.map(conv => conv.messages.filter(m => m.type === "user")).flat().map(m => m.content).sort(() => 0.5 - Math.random());

  const [suggestions, setSuggestions] = useState<string[] | undefined>(
    shuffled.slice(0, 3)
  );
  const [pendingAssistant, setPendingAssistant] = useState<Message | null>(null);
  const messagesRef = useRef<HTMLDivElement | null>(null);

  // typing effect for assistant's text
  const { displayed } = useTypingEffect(pendingAssistant?.text ?? null, 75);

  // when typing completes, append full assistant message (✅ includes meta)
  useEffect(() => {
    if (pendingAssistant && displayed === pendingAssistant.text) {
      setMessages((prev) => [...prev, pendingAssistant]);
      setPendingAssistant(null);
    }
  }, [displayed, pendingAssistant]);

  // auto-scroll
  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, displayed, pendingAssistant]);

  async function handleSend(text: string) {
    const userMsg: Message = {
      id: `u_${Date.now()}`,
      role: 'user',
      text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setSuggestions(undefined);

    try {
      // ✅ get full assistant message (includes budget breakdown in meta)
      const { assistant, suggestions: newSuggestions } = await getAssistantResponse(text);

      // start typing animation using assistant.text
      setPendingAssistant(assistant);

      // show suggestions later
      setTimeout(() => setSuggestions(newSuggestions), 1000);
    } catch {
      const errMsg: Message = {
        id: `err_${Date.now()}`,
        role: 'assistant',
        text: "Sorry — I couldn't reach the service. Please try again.",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errMsg]);
    }
  }

  function handleSuggestionClick(s: string) {
    handleSend(s);
  }

  return (
    <div className="chat-shell" role="application" aria-label="financial-chat">
      <div className="chat-header">
        <h3>Finley Chat</h3>
        <p className="muted">Ask about spending, budgets and more</p>
      </div>

      <div className="messages" ref={messagesRef}>
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}

        {pendingAssistant && (
          <div className="message-row align-left">
            <div className="bubble assistant typing">
              <div className="bubble-text">
                {displayed}
                <span className="cursor">|</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <SuggestionPills suggestions={suggestions} onSelect={handleSuggestionClick} />
      <InputBar onSend={handleSend} />
    </div>
  );
}
