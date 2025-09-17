import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('light');
    } else {
      root.classList.add('light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="glass rounded-full w-10 h-10 hover:glow transition-smooth"
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-glass-foreground" />
      ) : (
        <Moon className="h-5 w-5 text-glass-foreground" />
      )}
    </Button>
  );
};