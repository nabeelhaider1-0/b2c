import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ChatSystem.css";
import axios from "axios";

const ChatSystem = ({ isOpen, setIsOpen, toggleChat }) => {
  const navigate = useNavigate();

  const chatBotURL = import.meta.env.VITE_API_CHATBOT_BASE_URL;

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello, I am Escapra! ✈️🏨 How can I help you today with your flight or hotel booking?",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [currentQuickActions, setCurrentQuickActions] = useState([
    "Book me a flight",
    "Rent a hotel",
  ]);

  const [sessionId, setSessionId] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  // Close chat when clicking outside the chat panel

  // const chatPanelRef = useRef(null); // Ref for the chat panel

  // const closeChat = () => {
  //   setIsOpen(false); // Close the chat when the close button is clicked
  // };

  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (
  //       chatPanelRef.current &&
  //       !chatPanelRef.current.contains(event.target)
  //     ) {
  //       if (isOpen) {
  //         closeChat();
  //       }
  //     }
  //   };

  //   document.addEventListener("mousedown", handleClickOutside);

  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [isOpen]);

  const navigateToFlightSearch = (url) => {
    console.log("url =" + url);
    navigate(url);
  };

  const analyzeResponseForQuickActions = (botMessage) => {
    const message = botMessage.toLowerCase();

    if (
      (message.includes("one-way") || message.includes("one way")) &&
      (message.includes("round trip") || message.includes("return trip"))
    ) {
      return ["One-way", "Round trip"];
    }

    if (message.includes("economy") && message.includes("business")) {
      if (message.includes("first")) {
        return ["Economy", "Business", "First Class"];
      } else {
        return ["Economy", "Business"];
      }
    }

    if (
      (message.includes("confirm") && message.includes("correct")) ||
      (message.includes("yes") && message.includes("no"))
    ) {
      return ["Yes, confirm", "No, change details"];
    }

    return [];
  };

  const handleQuickAction = (action) => {
    setShowQuickActions(false);
    setCurrentQuickActions([]);

    const userMessage = {
      id: Date.now(),
      text: action,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMessage]);

    processQuickAction(action);
  };

  const processQuickAction = async (actionText) => {
    setIsTyping(true);

    try {
      const response = await sendMessageToAPI(actionText);

      const botMessage = {
        id: Date.now() + 1,
        text: response.botMessage,
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isComplete: response.isComplete,
      };

      setMessages((prev) => [...prev, botMessage]);

      let quickActions = response.quickActions || [];
      if (!quickActions || quickActions.length === 0) {
        quickActions = analyzeResponseForQuickActions(response.botMessage);
      }

      if (quickActions.length > 0) {
        setCurrentQuickActions(quickActions);
        setShowQuickActions(true);
      } else {
        setCurrentQuickActions([]);
        setShowQuickActions(false);
      }

      if (response.isComplete) {
        const completionMessage = {
          id: Date.now() + 2,
          text: "Great! I have all the information needed. Taking you to flight search results...",
          sender: "bot",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isComplete: true,
          isSystemMessage: true,
        };

        setTimeout(() => {
          setMessages((prev) => [...prev, completionMessage]);
          setCurrentQuickActions([]);
          setShowQuickActions(false);
        }, 500);
      }
    } catch (error) {
      console.error("Error in processQuickAction:", error);

      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting right now. Please try again.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, errorMessage]);

      setCurrentQuickActions(["Book me a flight", "Rent a hotel"]);
      setShowQuickActions(true);
    } finally {
      setIsTyping(false);
    }
  };

  const sendMessageToAPI = async (userMessage) => {
    try {
      setIsLoading(true);

      const requestBody = {
        userMessage: userMessage,
      };

      if (sessionId) {
        requestBody.sessionId = sessionId;
        console.log("Including sessionId in request:", sessionId);
        console.log(requestBody);
      } else {
        console.log(
          "No sessionId available - this is likely the first message"
        );
      }

      console.log(
        "Full request body being sent:",
        JSON.stringify(requestBody, null, 2)
      );

      // Use Axios to make the request
      const response = await axios.post(
        `${chatBotURL}/bot/chatbot`,
        requestBody,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      // Handle the response
      if (response.status === 200) {
        const data = response.data;

        console.log("API Response:", data);

        if (data.sessionId && !sessionId) {
          setSessionId(data.sessionId);
          console.log("Session ID stored:", data.sessionId);
        }

        if (data.isComplete === true) {
          console.log(
            "Conversation marked as complete! Triggering navigation..."
          );
          setTimeout(() => {
            navigateToFlightSearch(data.url);
          }, 2000);
        }

        const botMessage =
          data.botMessage ||
          "I'm sorry, I didn't understand that. Could you please try again?";

        return {
          botMessage,
          sessionData: data,
          isComplete: data.isComplete || false,
          quickActions: data.quickActions || [],
        };
      } else {
        throw new Error(`API Error: ${response.status}`);
      }
    } catch (error) {
      console.error("Error calling chatbot API:", error);
      return {
        botMessage:
          "I'm experiencing some technical difficulties. Please try again in a moment.",
        sessionData: null,
        isComplete: false,
        quickActions: [],
      };
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (inputMessage.trim() === "" || isLoading) return;

    const userMessageText = inputMessage.trim();
    setShowQuickActions(false);
    setCurrentQuickActions([]);

    const userMessage = {
      id: Date.now(),
      text: userMessageText,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    setInputMessage("");

    setIsTyping(true);

    try {
      const response = await sendMessageToAPI(userMessageText);

      const botMessage = {
        id: Date.now() + 1,
        text: response.botMessage,
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isComplete: response.isComplete,
      };

      setMessages((prev) => [...prev, botMessage]);

      let quickActions = response.quickActions || [];
      if (!quickActions || quickActions.length === 0) {
        quickActions = analyzeResponseForQuickActions(response.botMessage);
      }

      if (quickActions.length > 0) {
        setCurrentQuickActions(quickActions);
        setShowQuickActions(true);
      } else {
        setCurrentQuickActions([]);
        setShowQuickActions(false);
      }

      if (response.isComplete) {
        const completionMessage = {
          id: Date.now() + 2,
          text: "Great! I have all the information needed. Taking you to flight search results...",
          sender: "bot",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isComplete: true,
          isSystemMessage: true,
        };

        setTimeout(() => {
          setMessages((prev) => [...prev, completionMessage]);
          setCurrentQuickActions([]);
          setShowQuickActions(false);
        }, 500);
      }
    } catch (error) {
      console.error("Error in sendMessage:", error);

      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting right now. Please try again.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, errorMessage]);

      setCurrentQuickActions(["Book me a flight", "Rent a hotel"]);
      setShowQuickActions(true);
    } finally {
      setIsTyping(false);
    }
  };

  const resetSession = () => {
    setSessionId(null);
    setShowQuickActions(true);
    setCurrentQuickActions(["Book me a flight", "Rent a hotel"]);
    setMessages([
      {
        id: 1,
        text: "Hello! How can I help you with your flight booking today?",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    console.log("Session reset");
  };

  return (
    <>
      {/* Chat Button */}
      <button
        className={`ChatbotButton ${isOpen ? "ChatbotButton-rotate" : ""}`}
        onClick={toggleChat}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
          {isOpen ? (
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          ) : (
            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
          )}
        </svg>
      </button>

      {/* Chat Panel */}
      <div
        // ref={chatPanelRef}
        className={`ChatPanel ${isOpen ? "ChatPanel-open" : ""}`}
      >
        {/* Chat Header */}
        <div className="ChatbotHeader">
          <div className="ChatbotHeaderInner">
            <div className="ChatbotHeaderInnerLeft">
              <h3>Escapra AI Assistant</h3>
              <p>
                {isLoading
                  ? "Processing..."
                  : sessionId
                  ? "Session Active"
                  : "We're here to help!"}
              </p>
            </div>
            <div className="ChatbotHeaderInnerRight">
              {/* Session Status Indicator */}
              <div
                className={`status-indicator ${
                  sessionId
                    ? "session-active"
                    : isLoading
                    ? "loading"
                    : "default"
                }`}
              ></div>

              {/* DEBUG: Reset Session Button (remove in production) */}
              {sessionId && (
                <button onClick={resetSession} className="reset-session-button">
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
        {/* Messages Area */}
        <div className="messages-area">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message-container ${
                message.sender === "user" ? "user" : "bot"
              }`}
            >
              <div
                className={`message-bubble ${message.sender} ${
                  message.isSystemMessage ? "system" : ""
                }`}
              >
                <div className="message-text">
                  <span className="message-completee">{message.text}</span>
                  {message.isComplete && (
                    <span className="message-complete">✓ Complete</span>
                  )}
                </div>
                <div className="timestamp">{message.timestamp}</div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="typing-indicator">
              <div className="typingIndicatorDots">
                <div className="typingIndicatorDotsInner">
                  {[1, 2, 3].map((dot) => (
                    <div key={dot} className="dot"></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
        {/* Message Input */}
        <div className="ChatbotMessageInput">
          {/* Smart Quick Action Bubbles */}
          {showQuickActions && currentQuickActions.length > 0 && (
            <div className="quick-action-bubbles">
              <div className="quick-action-label">Quick options:</div>

              <div className="quick-action-buttons">
                {currentQuickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action)}
                    className="quick-action-button"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="chatbotInputFields">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={
                isLoading
                  ? "Processing your message..."
                  : "Type your message..."
              }
              onKeyPress={(e) => e.key === "Enter" && sendMessage(e)}
              onFocus={(e) => {
                setShowQuickActions(false);
                if (!isLoading) {
                  e.target.style.borderColor = "var(--primary-color)";
                }
              }}
              disabled={isLoading}
              className="message-input-field"
            />
            {/* Send Button */}
            <button
              onClick={sendMessage}
              disabled={inputMessage.trim() === "" || isLoading}
              className={`ChatBotSendButton ${
                inputMessage.trim() && !isLoading ? "active" : ""
              }`}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatSystem;
