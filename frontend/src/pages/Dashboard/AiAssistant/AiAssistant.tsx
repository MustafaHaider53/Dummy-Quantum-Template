import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ThumbsUp,
  ThumbsDown,
  SendHorizontal,
  User,
} from "lucide-react";
import openAi from "../../../assets/dashboard/OpenAI.svg";
import { getChatMessages, getFirebaseToken, sendChatMessage, getChatMessageById, type ChatMessage as ApiChatMessage } from "@/services/chatService";
import { getAccountDetails } from "@/services/authService";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { database, auth } from "../../../firebase";
import { ref, onValue, off } from "firebase/database";
import { signInWithCustomToken } from "firebase/auth";

type ChatMessage = {
  sender: "user" | "ai";
  text: string;
  loading?: boolean;
  timestamp?: number;
};

export const AiAssistant = () => {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [accountDetails, setAccountDetails] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMorePages, setHasMorePages] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const hasUserSentMessageRef = useRef(false);
  const processedMessageIds = useRef<Set<number>>(new Set());
  const isProcessingRef = useRef(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);

  useEffect(() => {
    const loadChatMessages = async () => {
      try {
        setIsLoading(true);
        const apiMessages = await getChatMessages(1, 20);
        
        const convertedMessages: ChatMessage[] = apiMessages.items.map((msg: ApiChatMessage) => ({
          sender: (msg.is_bot ? "ai" : "user") as "ai" | "user",
          text: msg.message,
        })).reverse();
        
        setChat(convertedMessages);
        setCurrentPage(1);
        setHasMorePages(apiMessages.pages > 1);
        
        setTimeout(() => {
          scrollToBottom();
        }, 100);
      } catch (error) {
        console.error("❌ Failed to load chat messages:", error);
        if (error instanceof AxiosError) {
          toast.error(error.response?.data?.message || "Failed to load chat messages");
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadChatMessages();
  }, []);

  const scrollToBottom = () => {
    const chatContainer = chatContainerRef.current;
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  };

  const loadMoreMessages = async () => {
    if (isLoadingMore || !hasMorePages) return;
    
    try {
      setIsLoadingMore(true);
      shouldAutoScrollRef.current = false;
      
      const nextPage = currentPage + 1;
      const apiMessages = await getChatMessages(nextPage, 20);
      
      const convertedMessages: ChatMessage[] = apiMessages.items.map((msg: ApiChatMessage) => ({
        sender: msg.is_bot ? "ai" : "user",
        text: msg.message,
      }));
      
      const chatContainer = chatContainerRef.current;
      const previousScrollHeight = chatContainer?.scrollHeight || 0;
      
      setChat(prevChat => [...convertedMessages, ...prevChat]);
      setCurrentPage(nextPage);
      setHasMorePages(nextPage < apiMessages.pages);
      
      requestAnimationFrame(() => {
        if (chatContainer) {
          const newScrollHeight = chatContainer.scrollHeight;
          const heightDifference = newScrollHeight - previousScrollHeight;
          
          chatContainer.scrollTop = heightDifference;
          
          chatContainer.scrollTop = heightDifference;
        }
      });
    } catch (error) {
      console.error("❌ Failed to load more messages:", error);
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || "Failed to load more messages");
      }
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    const loadAccountDetails = async () => {
      try {
        const accountData = await getAccountDetails();
        setAccountDetails(accountData);
      } catch (error) {
        console.error("❌ Failed to load account details:", error);
        if (error instanceof AxiosError) {
          toast.error(error.response?.data?.message || "Failed to load account details");
        }
      }
    };

    loadAccountDetails();
  }, []);



  useEffect(() => {
    const connectFirebase = async () => {
      if (!accountDetails?.items?.[0]?.user?.id) {
        console.log("Account details not loaded yet, skipping Firebase connection");
        return;
      }
      
      try {
        const tokenResponse = await getFirebaseToken();
        await signInWithCustomToken(auth, tokenResponse.token);
        
        setIsConnected(true);
        setupRealtimeListener();
      } catch (error) {
        console.error("❌ Failed to connect to Firebase:", error);
        toast.error("Failed to connect to database");
      }
    };
    connectFirebase();
  }, [accountDetails]);

  const setupRealtimeListener = () => {
    if (!accountDetails?.items?.[0]?.user?.id) {
      console.log("Account details not loaded yet, skipping Firebase setup");
      return;
    }
    
    const chatRef = ref(database, `/users/${accountDetails.items[0].user.id}`);
    
    onValue(chatRef, async (snapshot) => {
      const data = snapshot.val();
      
      if (data && hasUserSentMessageRef.current) {
        const entries = Object.values(data) as any[];
        if (entries.length > 0) {
          const latestEntry = entries[entries.length - 1];
          
          if (latestEntry.event === 'CHAT' && latestEntry.message && latestEntry.message.id) {
            const messageId = latestEntry.message.id;
            
            if (isProcessingRef.current) {
              return;
            }
            
            if (processedMessageIds.current.has(messageId)) {
              return;
            }
            
            isProcessingRef.current = true;
            processedMessageIds.current.add(messageId);
            
            try {
              const messageDetails = await getChatMessageById(messageId);
              
              const aiMessage: ChatMessage = {
                sender: "ai",
                text: messageDetails.message,
                timestamp: Date.now()
              };
              
              // Remove loading message and add the real AI message
              setChat(prevChat => {
                const withoutLoading = prevChat.filter(msg => !msg.loading);
                return [...withoutLoading, aiMessage];
              });
              setIsLoading(false);
              hasUserSentMessageRef.current = false;
              
            } catch (error) {
              console.error("Failed to fetch message details:", error);
              setIsLoading(false);
              processedMessageIds.current.delete(messageId);
            } finally {
              isProcessingRef.current = false;
            }
          }
        }
      } else if (data && !hasUserSentMessageRef.current) {
        console.log("Firebase data received but user hasn't sent a message yet"); 
      } else {
        console.log("No data in snapshot");
      }
    }, (error) => {
      console.error("❌ Real-time listener error:", error);
      setIsLoading(false); 
    });

    return () => {
      off(chatRef);
    };
  };

  useEffect(() => {
    return () => {
      if (isConnected && accountDetails?.items?.[0]?.user?.id) {
        const chatRef = ref(database, `/users/${accountDetails.items[0].user.id}`);
        off(chatRef);
      } 
    };
  }, [isConnected, accountDetails]);

  // Scroll event listener for infinite scroll
  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (!chatContainer) return;

    const handleScroll = () => {
      console.log("handleScroll");
      const { scrollTop, scrollHeight, clientHeight } = chatContainer;
      
      // Check if user is near the bottom (within 100px)
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100;
      shouldAutoScrollRef.current = isNearBottom;
      
      // Load more messages when user scrolls to the top
      if (scrollTop === 0 && hasMorePages && !isLoadingMore) {
        loadMoreMessages();
      }
    };

    chatContainer.addEventListener('scroll', handleScroll);
    return () => chatContainer.removeEventListener('scroll', handleScroll);
  }, [hasMorePages, isLoadingMore, currentPage]);

  // Auto scroll to bottom when new messages are added
  useEffect(() => {
    if (shouldAutoScrollRef.current) {
      setTimeout(() => {
        scrollToBottom();
      }, 100);
    }
  }, [chat]);


 const handleSend = async () => {
    if (!input.trim()) {
      return;
    }
    
    const messageText = input;
    
    // Add user message to chat immediately
    const userMessage: ChatMessage = {
      sender: "user",
      text: messageText,
      timestamp: Date.now()
    };
    
    // Add loading message for AI response
    const loadingMessage: ChatMessage = {
      sender: "ai",
      text: "",
      loading: true,
      timestamp: Date.now()
    };
    
    setChat(prevChat => [...prevChat, userMessage, loadingMessage]);
    setInput("");
    setIsLoading(true);
    hasUserSentMessageRef.current = true;
    
    // Auto scroll to bottom when user sends a message
    setTimeout(() => {
      scrollToBottom();
    }, 100);
    
    try {
      await sendChatMessage(messageText);
      
    } catch (error) {
      console.error("❌ Failed to send message:", error);
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || "Failed to send message");
      } else {
        toast.error("Failed to send message");
      }
      setIsLoading(false);
      hasUserSentMessageRef.current = false; 
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="h-[85vh] flex flex-col bg-white dark:bg-darkBlack">
      {/* Connection Status Indicator */}
      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b">
        <div className="flex items-center gap-2 text-sm">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-gray-600 dark:text-gray-300">
            {isConnected ? 'Connected' : 'Connecting...'}
          </span>
        </div>
      </div>
      
      {/* Chat Container */}
      <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-2 space-y-2 min-h-0">
        {/* Load More Button */}
        {hasMorePages && !isLoadingMore && (
          <div className="flex justify-center py-4">
            <Button
              onClick={loadMoreMessages}
              variant="outline"
              size="sm"
              className="text-xs bg-white dark:bg-lightBlack border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
            >
              Load Previous Messages
            </Button>
          </div>
        )}
        {/* Loading indicator for pagination */}
        {isLoadingMore && (
          <div className="flex justify-center py-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">Loading previous messages...</div>
          </div>
        )}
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

      <div className="flex flex-col gap-2 bg-white dark:bg-darkBlack z-10 pt-2 pb-1 w-full flex-shrink-0">
        {/* TODO: ask backend api to add regenerate chat message */}
        {/* <div className="flex justify-center">
          <Button
            variant="outline"
            className="text-xs rounded-md text-primaryBrown border-primaryBrown px-4 py-1 cursor-pointer hover:text-primaryBrown/20 dark:bg-darkBlack dark:text-white "
            onClick={regenerateChatMessage}
            disabled={isLoading}
          >
            <RefreshCcw />
            Regenerate Message
          </Button>
        </div> */}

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
