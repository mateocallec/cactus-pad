import { useState } from 'react';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface PasswordPromptProps {
  onSubmit: (password: string) => void;
  isIncorrect?: boolean;
  isLoading?: boolean;
}

export function PasswordPrompt({ onSubmit, isIncorrect = false, isLoading = false }: PasswordPromptProps) {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim()) {
      onSubmit(password);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="w-full max-w-md p-8 rounded-xl bg-card border border-border">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">This pad is encrypted</h2>
          <p className="text-muted-foreground text-center mt-2">
            Enter the password to view and edit this pad.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full ${isIncorrect ? 'border-destructive' : ''}`}
              autoFocus
            />
            {isIncorrect && (
              <p className="text-destructive text-sm mt-2">Incorrect password. Please try again.</p>
            )}
          </div>
          <Button 
            type="submit" 
            className="w-full glow-primary"
            disabled={isLoading || !password.trim()}
          >
            {isLoading ? 'Unlocking...' : 'Unlock Pad'}
          </Button>
        </form>
      </div>
    </div>
  );
}
