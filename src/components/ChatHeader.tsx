import { ThemeToggle } from "./ThemeToggle";

export const ChatHeader = () => {
  return (
    <header className="glass-intense border-b border-glass-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-primary-glow flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">N</span>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-glass-foreground">
              NeuraChat
            </h1>
            <p className="text-sm text-muted-foreground">
              Your intelligent AI assistant
            </p>
          </div>
        </div>
        
        <ThemeToggle />
      </div>
    </header>
  );
};