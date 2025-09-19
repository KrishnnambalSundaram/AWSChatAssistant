import { useState } from "react";
import { Send, Mic, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSendMessage, disabled = false }: ChatInputProps) => {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="border-t border-glass-border bg-glass/50 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="glass-intense rounded-2xl p-3 flex items-end gap-3">
          {/* <Button
            variant="ghost"
            size="icon"
            className="shrink-0 w-10 h-10 rounded-xl hover:bg-muted/50 transition-smooth"
          >
            <Paperclip className="h-5 w-5 text-muted-foreground" />
          </Button> */}
          
          <div className="flex-1 relative">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={disabled}
              className={cn(
                "min-h-[44px] max-h-32 resize-none border-0 bg-transparent",
                "focus:ring-0 focus:ring-offset-0 text-glass-foreground",
                "placeholder:text-muted-foreground text-sm leading-relaxed",
                "scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent"
              )}
            />
          </div>
          
          <div className="flex gap-2 shrink-0">
            {/* <Button
              variant="ghost"
              size="icon"
              onClick={toggleRecording}
              className={cn(
                "w-10 h-10 rounded-xl transition-smooth",
                isRecording 
                  ? "bg-destructive hover:bg-destructive/80 animate-pulse-glow" 
                  : "hover:bg-muted/50"
              )}
            >
              <Mic className={cn(
                "h-5 w-5",
                isRecording ? "text-destructive-foreground" : "text-muted-foreground"
              )} />
            </Button> */}
            
            <Button
              onClick={handleSend}
              disabled={!message.trim() || disabled}
              className={cn(
                "w-10 h-10 rounded-xl bg-primary hover:bg-primary/80",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "transition-smooth glow"
              )}
            >
              <Send className="h-5 w-5 text-primary-foreground" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};