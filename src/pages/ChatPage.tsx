import { useEffect, useRef, useState } from "react";
import { askQuestion } from "../api/faqApi";
import { ChatMessage } from "../components/ChatMessage";
import { ChatInput } from "../components/ChatInput";
import { FiZap } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/chat.css"

interface Message {
    sender: "user" | "ai";
    text: string;
}

export const ChatPage = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const onSend = async (q: string) => {
        setMessages((m) => [...m, { sender: "user", text: q }]);
        setLoading(true);

        const res = await askQuestion(q);
        const a = res?.answer || res?.error || "Something went wrong.";

        // Artificial delay for animation feel
        setTimeout(() => {
            setMessages((m) => [...m, { sender: "ai", text: a }]);
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white relative overflow-hidden">
            {/* Animated background gradient blobs */}
            <div className="absolute -top-32 -left-32 w-[40rem] h-[40rem] bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-[35rem] h-[35rem] bg-sky-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            {/* Centered container */}
            <div className="relative mx-auto max-w-3xl px-4 py-8 md:py-12 z-10">
                {/* Header */}
                <motion.div
                    className="mb-8 flex items-center justify-center gap-3"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <FiZap className="text-yellow-400 text-xl md:text-2xl animate-pulse" />
                    <h1 className="text-xl md:text-2xl font-semibold tracking-wide text-slate-100">
                        Intelligent FAQ Assistant
                    </h1>
                </motion.div>

                {/* Chat Card */}
                <motion.div
                    className="rounded-3xl border border-white/10 bg-white/10 backdrop-blur-lg shadow-2xl transition-all duration-300 hover:bg-white/20"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Messages Area */}
                    <div className="h-[65vh] overflow-y-auto px-5 py-6 md:px-6 md:py-8 space-y-5 scrollbar-thin scrollbar-thumb-slate-700/60">
                        <AnimatePresence>
                            {messages.length === 0 && !loading && (
                                <motion.div
                                    key="empty"
                                    className="h-full grid place-items-center text-slate-400 italic text-sm md:text-base"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    Start chatting with your AI assistant…
                                </motion.div>
                            )}

                            {messages.map((m, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChatMessage sender={m.sender} text={m.text} />
                                </motion.div>
                            ))}

                            {loading && (
                                <motion.div
                                    key="loading"
                                    className="flex gap-3 items-center text-slate-300 text-sm px-2"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <div className="flex space-x-1">
                                        <div className="h-2.5 w-2.5 bg-sky-400 rounded-full animate-bounce"></div>
                                        <div className="h-2.5 w-2.5 bg-sky-400 rounded-full animate-bounce delay-150"></div>
                                        <div className="h-2.5 w-2.5 bg-sky-400 rounded-full animate-bounce delay-300"></div>
                                    </div>
                                    <span className="text-slate-400/80">AI is thinking…</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <div ref={endRef} />
                    </div>

                    {/* Input */}
                    <div className="border-t border-white/10 p-3 md:p-4 bg-white/5 backdrop-blur-xl rounded-b-3xl">
                        <ChatInput onSend={onSend} disabled={loading} />
                    </div>
                </motion.div>

                {/* Footer */}
                <motion.p
                    className="mt-6 text-center text-[12px] text-slate-400/70"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    Powered by your local Llama 🦙 — Answers stored in PostgreSQL.
                </motion.p>
            </div>
        </div>
    );
};
