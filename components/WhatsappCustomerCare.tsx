"use client";

import { useState, useEffect, useRef } from "react";
import { FaWhatsapp, FaTimes } from "react-icons/fa";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

export default function WhatsAppFloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [soundPlayed, setSoundPlayed] = useState(false);
  const whatsappNumber = "2349138688465";

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setChatHistory(["Hi! Ready to power your home or business? Let’s chat!"]);
      setHasNewMessage(true);
    }, 3000);

    return () => clearTimeout(timer1);
  }, []);

  const handleSend = () => {
    if (message.trim()) {
      const encodedMessage = encodeURIComponent(message.trim());
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
      window.open(whatsappURL, "_blank");
      setMessage("");
    }
  };

  const handleIconClick = () => {
    setIsOpen(!isOpen);
    setHasNewMessage(false);

    if (!soundPlayed && audioRef.current) {
      audioRef.current.play().catch((err) => console.error("Audio play failed:", err));
      setSoundPlayed(true);
    }
  };

  const handleCloseChat = () => setIsOpen(false);

  return (
    <>
      <audio ref={audioRef} src="/chat-pop.mp3" preload="auto" />
      <div className="fixed bottom-6 right-6 z-50">
        {isOpen && (
          <Card className="w-80 sm:w-96 bg-white shadow-lg rounded-lg border border-gray-200">
            <CardHeader className="flex items-center justify-between bg-blue-50 p-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/agent-avatar.png"
                  alt="Eljards Support Agent"
                  width={36}
                  height={36}
                  className="rounded-full"
                />
                <h4 className="text-sm font-bold text-blue-900">Eljards Support</h4>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseChat}
                className="text-gray-600 hover:text-blue-900"
                aria-label="Close chat"
              >
                <FaTimes size={18} />
              </Button>
            </CardHeader>

            <CardContent className="space-y-3 p-4 max-h-60 overflow-y-auto">
              {chatHistory.map((chat, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 bg-gray-100 p-3 rounded-md"
                >
                  <Image
                    src="/agent-avatar.png"
                    alt="Eljards Support Agent"
                    width={24}
                    height={24}
                    className="rounded-full mt-1"
                  />
                  <p className="text-sm text-gray-800">{chat}</p>
                </div>
              ))}
            </CardContent>

            <CardFooter className="flex flex-col gap-3 p-4 bg-blue-50">
              <Textarea
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-white border-gray-300 rounded-lg focus:ring-blue-600 focus:border-blue-600 resize-none"
                rows={3}
                aria-label="Type your message"
              />
              <Button
                className="w-full bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                onClick={handleSend}
                disabled={!message.trim()}
                aria-label="Send WhatsApp message"
              >
                Send via WhatsApp
              </Button>
            </CardFooter>
          </Card>
        )}
        <Button
          onClick={handleIconClick}
          className="rounded-full bg-blue-600 hover:bg-blue-700 text-white p-4 shadow-lg relative"
          aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        >
          <FaWhatsapp size={32} />
          {hasNewMessage && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
              1
            </span>
          )}
        </Button>
      </div>
    </>
  );
}