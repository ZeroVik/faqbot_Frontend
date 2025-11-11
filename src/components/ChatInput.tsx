import React, { useState } from "react";
import { FiSend } from "react-icons/fi";
import { motion } from "framer-motion";

interface ChatInputProps {
    onSend: (message: string) => void;
    disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
    const [value, setValue] = useState("");

    const handleSend = () => {
        if (!value.trim() || disabled) return;
        onSend(value.trim());
        setValue("");
    };

    const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSend();
    };

    return (
        <motion.div
            className="chat-input-container flex items-center gap-2 bg-white/10 rounded-2xl px-4 py-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <input
                className="chat-input flex-1 bg-transparent outline-none text-sm md:text-base text-slate-100 placeholder:text-slate-400"
                placeholder="Type your message..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKey}
                disabled={disabled}
            />
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSend}
                disabled={disabled}
                className={`send-btn flex items-center justify-center rounded-full p-2 transition-all duration-200 ${
                    disabled
                        ? "bg-slate-700/50 cursor-not-allowed"
                        : "bg-gradient-to-r from-sky-500 to-indigo-500 hover:shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                }`}
            >
                <FiSend className="text-white text-lg" />
            </motion.button>
        </motion.div>
    );
};
