import { ThemeToggle } from "./ThemeToggle";
import { Sparkles, Brain } from "lucide-react";

export const ChatHeader = () => {
  return (
    <header className="glass-intense border-b border-glass-border">
      <div className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary via-primary-glow to-accent flex items-center justify-center animate-pulse-glow">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <Sparkles className="w-4 h-4 text-primary absolute -top-1 -right-1 animate-pulse" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent animate-fade-in">
              NeuraChat
            </h1>
            <p className="text-sm text-muted-foreground font-medium tracking-wide">
              Your intelligent AI companion
            </p>
          </div>
        </div>
        
        <ThemeToggle />
      </div>
    </header>
  );
};