
import React, { useState, useEffect, useRef } from 'react';
import './style.css'; // chat styles (co-located)
import avatar from '../assets/trails-avatar.png'; // adjust path if needed
import CardRenderer from './CardRenderer'; // maps cardKey -> RoomsCard (and other cards)

/* =========================================================
   KNOWLEDGE BASE — nodes that should render cards include cardKey
   ========================================================= */
const KNOWLEDGE_BASE = {
  initial: {
    text: "Welcome to Trails of Bheta. I'm your concierge — how can I assist you today?",
    options: [
      { label: "Have a look at the rooms", nextStep: "rooms" },
      { label: "How to Reach us", nextStep: "reach" },
      { label: "Roadtrips from here", nextStep: "roadtrips" },
      { label: "Spiritually awakening treks", nextStep: "treks" },
      { label: "Avail for the rooms", nextStep: "avail" }
    ]
  },

  rooms: {
    text: "Here are our rooms.",
    cardKey: "rooms", // CardRenderer will render RoomsCard inside the bot bubble
    options: [{ label: "Back to main menu", nextStep: "initial" }]
  },

  reach: {
    text: "", // Kept blank or short intro so the component renders clearly
    cardKey: "reach",
  },

  roadtrips: {
    text: "We are surrounded by scenic drives suitable for all levels.",
    cardKey: "roadtrips",
  },

  treks: {
    text: "", 
    cardKey: "treks",
  },

  avail: {
    text: "Pick Your Most Trusted Booking Partner to Reserve Your Stay",
    cardKey: "booking_partners",
  },

  /* supporting nodes */
  directions_city: { text: "Directions from nearest city...", options: [{ label: "Back to main menu", nextStep: "initial" }] },
  public_transport: { text: "Public transport options...", options: [{ label: "Back to main menu", nextStep: "initial" }] },
  arrange_pickup: { text: "We can arrange pickup...", options: [{ label: "Back to main menu", nextStep: "initial" }] },
  walks: { text: "Short nature walks...", options: [{ label: "Back to main menu", nextStep: "initial" }] },
  day_treks: { text: "Day treks...", options: [{ label: "Back to main menu", nextStep: "initial" }] },
  roadtrip_ideas: { text: "Roadtrip ideas...", options: [{ label: "Back to main menu", nextStep: "initial" }] },
  collect_booking_info: { text: "Please enter your preferred check-in and check-out dates...", options: [{ label: "Back to main menu", nextStep: "initial" }] },
  cancellation_policy: { text: "Cancellation policy summary...", options: [{ label: "Back to main menu", nextStep: "initial" }] }
};

/* =========================================================
   OnlineReception component
   - Renders messages and shows RoomsCard inside a bot message when requested
   ========================================================= */
export default function OnlineReception({ onClose }) {
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const messageAreaRef = useRef(null);

  useEffect(() => {
    // initial bot message
    setMessages([{ sender: 'bot', text: KNOWLEDGE_BASE.initial.text, options: KNOWLEDGE_BASE.initial.options }]);
  }, []);

  useEffect(() => {
    if (messageAreaRef.current) {
      messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight;
    }
  }, [messages]);


  const handleOptionClick = (nextStep, label) => {
    // add user message to the end
    setMessages(prev => [...prev, { sender: 'user', text: label }]);

    // simulate typing then insert bot message
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const node = KNOWLEDGE_BASE[nextStep] || {};
      const botMsg = {
        sender: 'bot',
        text: node.text || '',
        cardKey: node.cardKey || null,   // if present, CardRenderer will render the exact card
        cardData: node.cardData || null,
        options: node.options || []
      };
      setMessages(prev => {
        // Add the new bot message and the follow-up prompt with main menu options
        return [...prev, botMsg, { 
          sender: 'bot', 
          text: 'How else may I help you?',
          options: KNOWLEDGE_BASE.initial.options
        }];
      });
    }, 600 + Math.random() * 400);
  };

  // Called when Reserve button inside RoomsCard is clicked
  const handleReserve = (bookingInfo) => {
    // Add a user-like message to the end
    setMessages(prev => [...prev, { sender: 'user', text: `Reserve: ${bookingInfo.room}` }]);

    // Simulate bot follow-up
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const botMsg = { sender: 'bot', text: `Thanks — I can help with that. Please provide check-in/check-out dates and guest count.` };
      setMessages(prev => {
        // Add the new bot message and the follow-up prompt with main menu options
        return [...prev, botMsg, { 
          sender: 'bot', 
          text: 'How else may I help you?',
          options: KNOWLEDGE_BASE.initial.options
        }];
      });
    }, 700);
  };

  return (
    <div className="chat-backdrop" role="dialog" aria-modal="true" aria-label="Chat dialog">
      <div className="chat-shell" style={{ width: 420 }}>
        {/* Header */}
        <header className="chat-header">
          <div style={{ textAlign: 'center' }}>
            <div className="chat-title">Trails of Bheta Concierge</div>
            <div className="chat-subtitle" aria-hidden>Virtual Concierge</div>
          </div>
          <button aria-label="Close chat" className="chat-close" onClick={onClose}>✕</button>
        </header>

        {/* Message area */}
        <div ref={messageAreaRef} className="message-area" role="log" aria-live="polite">
          {messages.map((msg, i) => {
            const isUser = msg.sender === 'user';
            return (
              <div key={i} className="message-row animate-slideUp" style={{ justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
                {!isUser && <div className="avatar" style={{ backgroundImage: `url(${avatar})` }} aria-hidden />}

                <div className={`bubble ${isUser ? 'user' : 'bot'}`}>
                  {/* If the message includes a cardKey, render the exact card component via CardRenderer */}
                  {msg.cardKey ? (
                    <CardRenderer cardKey={msg.cardKey} cardData={msg.cardData} onReserve={handleReserve} />
                  ) : (
                    <div>{msg.text}</div>
                  )}


                  {/* Options list - hidden while typing */}
                  {msg.options && !typing && (
                    <div className="options-list" role="list" aria-label="Options">
                      {msg.options.map((opt, idx) => (
                        <button
                          key={idx}
                          className="option-btn"
                          onClick={() => handleOptionClick(opt.nextStep, opt.label)}
                          role="listitem"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {typing && (
            <div className="message-row animate-slideUp" style={{ justifyContent: 'flex-start' }}>
              <div className="avatar" style={{ backgroundImage: `url(${avatar})` }} aria-hidden />
              <div className="bubble bot">
                <div className="typing" aria-hidden>
                  <div className="typing-dots" aria-hidden>
                    <span className="typing-dot" />
                    <span className="typing-dot delay" />
                    <span className="typing-dot delay2" />
                  </div>
                </div>
                <div className="sr-only">Assistant is typing</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
