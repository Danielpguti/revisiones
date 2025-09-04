import React, { useState, useEffect, useRef } from 'react';
import { getAssistantResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { sendBookingEmails } from '../services/emailService';
import { ServiceType, TimeSlot, ServiceLocation, TireQuality } from '../types';

interface AiAssistantProps {
    isOpen: boolean;
    onClose: () => void;
}

// FIX: Export the AiAssistant component so it can be imported in other files.
export const AiAssistant: React.FC<AiAssistantProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
      if (isOpen && messages.length === 0) {
        setMessages([
          { role: 'model', parts: [{ text: "¡Hola! Soy tu asistente virtual. ¿Cómo puedo ayudarte con la revisión de tu coche o el cambio de neumáticos?" }] }
        ]);
      }
    }, [isOpen, messages.length]);


    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        const aiResponseText = await getAssistantResponse(newMessages.map(m => ({
            role: m.role,
            parts: m.parts,
        })));
        
        const modelMessage: ChatMessage = { role: 'model', parts: [{ text: aiResponseText }] };

        setMessages(prev => [...prev, modelMessage]);
        setIsLoading(false);
    };


    if (!isOpen) return null;

    return (
        <div className="fixed bottom-0 right-0 sm:bottom-8 sm:right-8 w-full h-full sm:w-96 sm:h-[600px] z-50 flex flex-col">
            <div className="flex-grow flex flex-col bg-white shadow-2xl rounded-t-lg sm:rounded-lg overflow-hidden">
                {/* Header */}
                <div className="bg-slate-800 text-white p-4 flex justify-between items-center">
                    <h3 className="font-bold text-lg"><i className="fas fa-robot mr-2"></i> Asistente Virtual</h3>
                    <button onClick={onClose} className="text-slate-300 hover:text-white">&times;</button>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto bg-slate-50">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs md:max-w-sm rounded-xl px-4 py-2 ${msg.role === 'user' ? 'bg-cyan-500 text-white' : 'bg-slate-200 text-slate-800'}`}>
                                    <p className="whitespace-pre-wrap">{msg.parts[0].text}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-200 text-slate-800 rounded-xl px-4 py-2">
                                    <div className="flex items-center space-x-1">
                                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></span>
                                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse delay-75"></span>
                                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse delay-150"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input */}
                <div className="p-4 bg-white border-t">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Escribe tu mensaje..."
                            className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-cyan-500 focus:border-cyan-500"
                            disabled={isLoading}
                        />
                        <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-cyan-500 text-white p-2 rounded-lg disabled:bg-slate-300">
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};