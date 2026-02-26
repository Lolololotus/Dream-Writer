"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInspirationStore } from "@/store/useInspirationStore";
import { Send } from "lucide-react";

/**
 * Dialogue component handles the glassmorphism chat UI and Gemini integration.
 * It features the 'Jimini' persona and dynamic poetic questions.
 */
export default function Dialogue() {
    const { getCurrentImage, addKeywords, keywords } = useInspirationStore();
    const [message, setMessage] = useState("");
    const [chatHistory, setChatHistory] = useState<any[]>([]);
    const [currentResponse, setCurrentResponse] = useState<any>({
        message: "안녕히 주무셨나요, 작가님? 깊은 밤하늘을 지나 영감의 정원에 오신 것을 환영해요. 이 그림을 보면 어떤 기분이 드시나요?",
        choices: ["포근한 기분이에요", "반짝이는 기분이에요"],
    });
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [chatHistory, currentResponse]);

    const handleSend = async (text: string) => {
        if (!text.trim() || isLoading) return;

        setIsLoading(true);
        const userMessage = text;
        setChatHistory([...chatHistory, { role: "user", text: userMessage }]);
        setMessage("");

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: userMessage,
                    currentImage: getCurrentImage(),
                    history: chatHistory,
                }),
            });

            const data = await response.json();

            if (data.extractedKeywords) {
                addKeywords(data.extractedKeywords);
            }

            setCurrentResponse(data);
            setChatHistory(prev => [...prev, { role: "assistant", text: data.message }]);
        } catch (error) {
            setCurrentResponse({
                message: "작가님의 영감을 듣는 중에 잠시 별빛이 흔들렸네요. 다시 한 번 말씀해 주시겠어요?",
                choices: ["네, 다시 말할게요"],
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full h-full max-w-4xl mx-auto flex flex-col gap-4">
            {/* Chat Display (Glassmorphism) */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 custom-scrollbar"
            >
                <AnimatePresence mode="popLayout">
                    {chatHistory.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-star-glow text-xl md:text-2xl font-medium leading-relaxed"
                        >
                            {currentResponse.message}
                        </motion.div>
                    )}

                    {chatHistory.map((chat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: chat.role === "user" ? 20 : -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`mb-4 ${chat.role === "user" ? "text-right" : "text-left"}`}
                        >
                            <div className={`inline-block p-4 rounded-2xl max-w-[85%] ${chat.role === "user"
                                    ? "bg-star-gold/20 text-star-gold border border-star-gold/30"
                                    : "bg-white/5 text-white/90 border border-white/10"
                                }`}>
                                {chat.text}
                            </div>
                        </motion.div>
                    ))}

                    {isLoading && (
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-white/30 italic">
                            지미니가 작가님의 생각을 귀 기울여 듣고 있어요...
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Inputs & Choices */}
            <div className="flex-none flex flex-col gap-3">
                {/* Choice Buttons */}
                <div className="flex flex-wrap gap-2">
                    {currentResponse.choices?.map((choice: string, i: number) => (
                        <button
                            key={i}
                            onClick={() => handleSend(choice)}
                            disabled={isLoading}
                            className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-star-glow transition-all active:scale-95 disabled:opacity-50"
                        >
                            {choice}
                        </button>
                    ))}
                </div>

                {/* Text Input */}
                <div className="relative">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend(message)}
                        placeholder="아니면 또 다른 느낌이 있나요?"
                        disabled={isLoading}
                        className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3.5 pr-14 text-white focus:outline-none focus:ring-2 focus:ring-star-gold/50 transition-all"
                    />
                    <button
                        onClick={() => handleSend(message)}
                        disabled={isLoading || !message.trim()}
                        className="absolute right-2 top-1.5 p-2 bg-star-gold rounded-full text-indigo-night hover:bg-star-glow transition-colors disabled:opacity-50"
                    >
                        <Send className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </div>
    );
}
