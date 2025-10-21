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
export const AiAssistant = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F9F9F9]">
      {/* Chat Container */}
      <div className="p-2 space-y-2">
        {/* User Message */}
        <div className="flex gap-2 items-start">
          <div className="w-8 h-8 rounded-md bg-neutral-700 text-white flex items-center justify-center text-sm ">
            <User />
          </div>
          <p className="font-medium text-sm mt-1">What is a AI Assistant?</p>
        </div>

        {/* AI Response */}
        <Card className=" bg-[#E5E2DF] p-4 flex items-start justify-between">
          <div className="flex gap-3 justify-between w-full">
            <div className="flex justify-start items-start gap-2 w-full">
              <div className="w-8 h-8 bg-[#0FA47F] rounded p-1">
                <img src={openAi} alt="ai" className="w-full h-full" />
              </div>
              <p className="text-xs text-gray-800 w-full">
                An AI Assistant is a computer program that simulates human
                conversation through voice commands or text chats or both. It
                can be integrated with various messaging platforms like Facebook
                Messenger, WhatsApp, WeChat, etc. and can be used for a variety
                of purposes, such as customer service, entertainment, and
                e-commerce.
              </p>
            </div>
            {/* Like / Dislike */}
            <div className="flex ">
              <Button size="icon" variant="ghost" className="cursor-pointer">
                <ThumbsUp className="w-4 h-4 text-muted-foreground" />
              </Button>
              <Button size="icon" variant="ghost" className="cursor-pointer">
                <ThumbsDown className="w-4 h-4 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Regenerate Button */}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-center">
          <Button
            variant="outline"
            className="text-xs rounded-md text-primaryBrown border-primaryBrown px-4 py-1 cursor-pointer hover:text-primaryBrown/80"
          >
            <RefreshCcw />
            Regenerate response
          </Button>
        </div>

        {/* Footer Input Area */}
        <div className="w-full relative">
          <Input
            placeholder="Message.................."
            className="flex-grow border-none shadow rounded bg-[#A89483] text-sm placeholder:text-white/80"
          />
          <Button
            size="icon"
            className="bg-transparent text-white hover:bg-[#7e6b5d] absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer "
          >
            <SendHorizontal className="w-4 h-4 " />
          </Button>
        </div>
        {/* Footer Note */}
        <div className="text-center text-[10px] py-2 text-gray-500">
          Free Research Preview. Our goal is to make AI systems more natural and
          safe to interact with. Your feedback will help us improve.
        </div>
      </div>
    </div>
  );
};
