import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  isLoading?: boolean;
  timestamp?: string;
}

export const MessageBubble = ({ 
  message, 
  isUser, 
  isLoading = false,
  timestamp 
}: MessageBubbleProps) => {
  return (
    <div className={cn(
      "flex w-full animate-message-slide-in",
      isUser ? "justify-end" : "justify-start"
    )}>
      <div className={cn(
        "max-w-[80%] md:max-w-[70%] px-4 py-3 rounded-2xl transition-smooth",
        isUser 
          ? "bg-user-bubble text-user-bubble-foreground ml-4" 
          : "glass mr-4 text-ai-bubble-foreground",
        "shadow-[var(--shadow-message)]"
      )}>
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-ai-thinking"></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-ai-thinking" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-ai-thinking" style={{ animationDelay: '0.4s' }}></div>
            </div>
            <span className="text-sm text-muted-foreground">Thinking...</span>
          </div>
        ) : (
          <div>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {message}
            </p>
            {timestamp && (
              <p className="text-xs text-muted-foreground mt-2 opacity-70">
                {timestamp}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};