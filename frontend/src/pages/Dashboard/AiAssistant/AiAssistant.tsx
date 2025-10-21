import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ThumbsUp,
  ThumbsDown,
  SendHorizontal,
  RefreshCcw,
  User,
} from "lucide-react";
import openAi from "../../../assets/dashboard/OpenAI.svg";

type ChatMessage = {
  sender: "user" | "ai";
  text: string;
  loading?: boolean;
};

export const AiAssistant = () => {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<ChatMessage[]>([
    {
      sender: "user",
      text: "What is a AI Assistant?",
    },
    {
      sender: "ai",
      text: "An AI Assistant is a computer program that simulates human conversation through voice commands or text chats or both. It can be integrated with various messaging platforms like Facebook Messenger, WhatsApp, WeChat, etc. and can be used for a variety of purposes, such as customer service, entertainment, and e-commerce.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { sender: "user", text: input };
    setChat((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setChat((prev) => [
      ...prev,
      { sender: "ai", text: "Thinking...", loading: true },
    ]);
    setTimeout(() => {
      setChat((prev) => {
        // Replace last loading AI message with real response
        const updated = [...prev];
        const idx = updated.findIndex((m) => m.loading);
        if (idx !== -1) {
          updated[idx] = {
            sender: "ai",
            text: `AI response to: "${userMsg.text}"`,
          };
        }
        return updated;
      });
      setIsLoading(false);
    }, 1200);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="h-[85vh] flex flex-col bg-white dark:bg-darkBlack relative">
      {/* Chat Container */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {chat.map((msg, idx) =>
          msg.sender === "user" ? (
            <div
              key={idx}
              className="flex gap-2 items-start w-full bg-gray-200 dark:bg-upperBlack p-4 rounded-md"
            >
              <div className="w-8 h-8 rounded-md bg-gray-700 text-white flex items-center justify-center text-sm">
                <User />
              </div>
              <p className="font-medium text-sm mt-1 dark:text-white">
                {msg.text}
              </p>
            </div>
          ) : (
            <Card
              key={idx}
              className="bg-[#E5E2DF] dark:bg-lightBlack dark:border-none p-4 flex items-start justify-between"
            >
              <div className="flex gap-3 justify-between w-full">
                <div className="flex justify-start items-start gap-2 w-full">
                  <div className="w-8 h-8 bg-[#0FA47F] rounded p-1">
                    <img src={openAi} alt="ai" className="w-full h-full" />
                  </div>
                  <p className="text-xs text-gray-800 dark:text-white w-full">
                    {msg.loading ? (
                      <span className="italic text-gray-400">Thinking...</span>
                    ) : (
                      msg.text
                    )}
                  </p>
                </div>
                {!msg.loading && (
                  <div className="flex">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="cursor-pointer  dark:hover:bg-lightBlack "
                    >
                      <ThumbsUp className="w-4 h-4 text-muted-foreground dark:text-white dark:hover:text-white/80" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="cursor-pointer dark:hover:bg-lightBlack"
                    >
                      <ThumbsDown className="w-4 h-4 text-muted-foreground dark:text-white dark:hover:text-white/80" />
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          )
        )}
      </div>
      {/* Sticky Chat Input Area */}
      <div className="flex flex-col gap-2 bg-white dark:bg-darkBlack z-10 pt-2 pb-1 w-full absolute bottom-0">
        <div className="flex justify-center">
          <Button
            variant="outline"
            className="text-xs rounded-md text-primaryBrown border-primaryBrown px-4 py-1 cursor-pointer hover:text-primaryBrown/20 dark:bg-darkBlack dark:text-white "
            onClick={() => {
              // Optionally regenerate last AI response
              if (chat.length > 1 && chat[chat.length - 1].sender === "ai") {
                const lastUserMsg = [...chat]
                  .reverse()
                  .find((m) => m.sender === "user");
                if (lastUserMsg) {
                  setChat((prev) => [
                    ...prev,
                    { sender: "ai", text: "Thinking...", loading: true },
                  ]);
                  setIsLoading(true);
                  setTimeout(() => {
                    setChat((prev) => {
                      const updated = [...prev];
                      const idx = updated.findIndex((m) => m.loading);
                      if (idx !== -1) {
                        updated[idx] = {
                          sender: "ai",
                          text: `Regenerated AI response to: "${lastUserMsg.text}"`,
                        };
                      }
                      return updated;
                    });
                    setIsLoading(false);
                  }, 1200);
                }
              }
            }}
            disabled={isLoading}
          >
            <RefreshCcw />
            Regenerate response
          </Button>
        </div>

        {/* Footer Input Area */}
        <div className="w-full relative">
          <Input
            placeholder="Message.................."
            className="flex-grow  focus:ring-none focus:border-2 focus:border-primaryBrown rounded bg-white dark:bg-lightBlack border-2 border-primaryBrown text-sm text-primaryBrown placeholder:text-primaryBrown/80 pl-10 pr-12 dark:border-none dark:text-white dark:placeholder:text-white"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            disabled={isLoading}
          />
          <Button
            size="icon"
            className="bg-transparent text-[#7e6b5d] dark:text-white hover:bg-transparent absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={handleSend}
            disabled={isLoading}
          >
            <SendHorizontal className="w-4 h-4 " />
          </Button>
        </div>
        {/* Footer Note */}
        <div className="text-center text-[10px]  text-gray-500 dark:text-white">
          <strong>Disclaimer:</strong> We do not hold an Australian Financial Services (AFS) licence. This is general information only and not financial advice.
        </div>
      </div>
    </div>
  );
};
