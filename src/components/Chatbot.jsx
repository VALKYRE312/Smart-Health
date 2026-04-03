import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Chatbot() {
  const navigate = useNavigate();

  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("chats");
    return saved ? JSON.parse(saved) : [{ id: 1, title: "New Chat", messages: [] }];
  });

  const [activeChat, setActiveChat] = useState(1);
  const [input, setInput] = useState("");
  const [nextId, setNextId] = useState(() => {
    const saved = localStorage.getItem("nextId");
    return saved ? JSON.parse(saved) : 2;
  });

  const [library, setLibrary] = useState(() => {
    const saved = localStorage.getItem("library");
    return saved ? JSON.parse(saved) : [];
  });

  const [activePage, setActivePage] = useState("chat");
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);

  // Store data to localStorage
  useEffect(() => {
    localStorage.setItem("chats", JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem("nextId", JSON.stringify(nextId));
  }, [nextId]);

  useEffect(() => {
    localStorage.setItem("library", JSON.stringify(library));
  }, [library]);

  // Initialize SpeechRecognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = "en-US";
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => prev + (prev ? " " : "") + transcript);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      console.warn("SpeechRecognition API not supported in this browser.");
    }
  }, []);

  // Send message handler
  const handleSend = () => {
    if (!input.trim()) return;
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat
          ? {
              ...c,
              messages: [
                ...c.messages,
                { sender: "user", text: input },
                { sender: "bot", text: "This is a placeholder response 🤖" },
              ],
            }
          : c
      )
    );
    setInput("");
  };

  // New chat
  const handleNewChat = () => {
    setChats([...chats, { id: nextId, title: `Chat ${nextId}`, messages: [] }]);
    setActiveChat(nextId);
    setNextId(nextId + 1);
  };

  // File Upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setChats((prev) =>
          prev.map((c) =>
            c.id === activeChat
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    {
                      sender: "user",
                      text: "📎 Sent an image",
                      image: ev.target.result,
                    },
                    {
                      sender: "bot",
                      text: "Got your image, processing...",
                    },
                  ],
                }
              : c
          )
        );

        setLibrary((prev) => [
          ...prev,
          { id: Date.now(), src: ev.target.result, type: "user" },
        ]);
      };
      reader.readAsDataURL(file);
    }
  };

  // 🎙️ Toggle voice input
  const toggleListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  return (
    <div className="flex h-screen bg-[#111] text-white">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-800 bg-[#1a1a1a] p-4 flex flex-col">
        <div className="flex items-center mb-4 space-x-2">
          <button
            onClick={() => navigate("/")}
            className="text-2xl text-gray-300 cursor-pointer hover:text-purple-400"
            aria-label="Back to Home"
          >
            <i className="ri-arrow-left-box-line" data-icon="\ea64"></i>

          </button>
          <h2 className="text-lg font-bold">Smart Health</h2>
        </div>

        <button
          onClick={handleNewChat}
          className="w-full px-3 py-2 mb-4 transition bg-purple-600 rounded hover:bg-purple-700"
        >
          + New Chat
        </button>

        <button
          onClick={() => setActivePage("library")}
          className={`w-full text-left px-3 py-2 mb-4 rounded ${
            activePage === "library"
              ? "bg-purple-700 text-white"
              : "hover:bg-gray-800 text-gray-300"
          }`}
        >
          📂 Library
        </button>

        <div className="flex-1 space-y-2 overflow-y-auto">
          {chats.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActivePage("chat");
                setActiveChat(c.id);
              }}
              className={`w-full text-left px-3 py-2 rounded ${
                activeChat === c.id && activePage === "chat"
                  ? "bg-purple-700 text-white"
                  : "hover:bg-gray-800 text-gray-300"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat / Library */}
      <div className="flex flex-col flex-1">
        {activePage === "library" ? (
          <div className="p-6 overflow-y-auto">
            <h2 className="mb-4 text-lg font-bold">📂 Image Library</h2>
            {library.length === 0 ? (
              <p className="text-gray-500">No images stored yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {library.map((img) => (
                  <div key={img.id} className="p-2 bg-gray-800 rounded-lg">
                    <img
                      src={img.src}
                      alt="library item"
                      className="object-cover w-full h-32 rounded"
                    />
                    <span className="block mt-2 text-xs text-center text-gray-400">
                      {img.type === "ai" ? "AI Generated" : "User Upload"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              {chats
                .find((c) => c.id === activeChat)
                ?.messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      m.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-lg px-4 py-2 rounded-lg ${
                        m.sender === "user"
                          ? "bg-purple-600 text-white"
                          : "bg-gray-800 text-gray-200"
                      }`}
                    >
                      {m.image ? (
                        <img
                          src={m.image}
                          alt="Uploaded"
                          className="max-w-xs rounded"
                        />
                      ) : (
                        m.text
                      )}
                    </div>
                  </div>
                ))}

              {chats.find((c) => c.id === activeChat)?.messages.length === 0 && (
                <p className="text-center text-gray-500">
                  💬 Start chatting with Smart Health Assistant
                </p>
              )}
            </div>

            {/* Input Section */}
            <div className="p-4 border-t border-gray-800 flex items-center space-x-2 bg-[#1a1a1a] relative">
              <input
                type="file"
                id="fileInput"
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
              />

              {/* 📎 Attach Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowAttachMenu((prev) => !prev)}
                  className="p-2 rounded hover:bg-gray-700"
                >
                  📎
                </button>

                {showAttachMenu && (
                  <div className="absolute bottom-12 left-0 bg-gray-800 rounded-lg shadow-lg w-40 py-2 z-50">
                    <button
                      onClick={() => {
                        setShowAttachMenu(false);
                        alert("📷 Open Camera — implement logic here!");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-700"
                    >
                      📷 Camera
                    </button>
                    <button
                      onClick={() => {
                        setShowAttachMenu(false);
                        document.getElementById("fileInput").click();
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-700"
                    >
                      🖼️ Photos
                    </button>
                    <button
                      onClick={() => {
                        setShowAttachMenu(false);
                        alert("📁 Open File Explorer — implement logic here!");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-700"
                    >
                      📁 Files
                    </button>
                  </div>
                )}
              </div>

              {/* Textbox */}
              <input
                type="text"
                className="flex-1 px-3 py-2 text-white placeholder-gray-400 bg-gray-800 rounded outline-none"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />

              {/* 🎙️ Voice Button */}
              <button
                onClick={toggleListening}
                className={`p-2 rounded-full ${
                  isListening ? "bg-red-600 animate-pulse" : "bg-gray-700"
                } hover:bg-purple-600 transition`}
                title={isListening ? "Stop Recording" : "Start Voice Input"}
              >
                🎙️
              </button>

              {/* Send */}
              <button
                onClick={handleSend}
                className="px-4 py-2 text-white bg-purple-600 rounded hover:bg-purple-700"
              >
                Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
