import { useState } from 'react';
import { Lock, Unlock, QrCode, Clock } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { QRModal } from '@/components/QRModal';
import { formatDistanceToNow, format } from 'date-fns';

interface PadNavbarProps {
  isEncrypted: boolean;
  onEncryptChange: (encrypted: boolean, password?: string) => void;
  createdAt: number;
  updatedAt: number;
  expiresAt: number;
  currentUrl: string;
}

export function PadNavbar({
  isEncrypted,
  onEncryptChange,
  createdAt,
  updatedAt,
  expiresAt,
  currentUrl,
}: PadNavbarProps) {
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [password, setPassword] = useState('');
  const [showQRModal, setShowQRModal] = useState(false);

  const handleEncryptToggle = (checked: boolean) => {
    if (!checked) {
      // Removing encryption
      onEncryptChange(false, '');
      setShowPasswordInput(false);
      setPassword('');
    } else {
      // Adding encryption - show password input
      setShowPasswordInput(true);
    }
  };

  const handleEncryptSubmit = () => {
    if (password.trim()) {
      onEncryptChange(true, password);
      setShowPasswordInput(false);
      setPassword('');
    }
  };

  const formatTime = (timestamp: number) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp * 1000);
    const now = new Date();
    const diffMinutes = (now.getTime() - date.getTime()) / (1000 * 60);
    
    if (diffMinutes < 1) {
      return 'now';
    }
    
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const formatExpiry = (timestamp: number) => {
    if (!timestamp) return 'Never';
    return format(new Date(timestamp * 1000), 'MMM d, yyyy HH:mm');
  };

  return (
    <>
      <nav className="flex items-center justify-between px-4 py-3 bg-navbar-bg border-b border-border">
        {/* Left section: Logo + Encrypt */}
        <div className="flex items-center gap-6">
          <Logo size="sm" />
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Checkbox
                id="encrypt"
                checked={isEncrypted || showPasswordInput}
                onCheckedChange={handleEncryptToggle}
                className="border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <label 
                htmlFor="encrypt" 
                className="text-sm text-muted-foreground cursor-pointer flex items-center gap-1.5"
              >
                {isEncrypted ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                Encrypt
              </label>
            </div>

            {(showPasswordInput || isEncrypted) && (
              <div className="flex items-center gap-2 animate-fade-in">
                <Input
                  type="password"
                  placeholder={isEncrypted ? "New password" : "Password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-8 w-40 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleEncryptSubmit()}
                />
                <Button 
                  size="sm" 
                  onClick={handleEncryptSubmit}
                  disabled={!password.trim()}
                  className="h-8"
                >
                  {isEncrypted ? "Update" : "Encrypt"}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Center section: Timestamps */}
        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Created: {formatTime(createdAt)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>Updated: {formatTime(updatedAt)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>Expires: {formatExpiry(expiresAt)}</span>
          </div>
        </div>

        {/* Right section: QR Code */}
        <div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowQRModal(true)}
            className="text-muted-foreground hover:text-foreground hover:bg-secondary"
          >
            <QrCode className="w-5 h-5" />
          </Button>
        </div>
      </nav>

      <QRModal
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
        url={currentUrl}
      />
    </>
  );
}
