import React from "react";
import { motion } from "framer-motion";

interface ChatMessageProps {
    sender: "user" | "ai";
    text: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ sender, text }) => {
    const isUser = sender === "user";

    return (
        <motion.div
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm md:text-base leading-relaxed shadow-md transition-all ${
                    isUser
                        ? "bg-gradient-to-r from-sky-500/80 to-indigo-500/80 text-white self-end rounded-br-none"
                        : "bg-white/10 text-slate-100 border border-white/10 backdrop-blur-md rounded-bl-none"
                }`}
            >
                {text}
            </div>
        </motion.div>
    );
};
