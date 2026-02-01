import { useState, useCallback, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PadNavbar } from '@/components/PadNavbar';
import { Editor } from '@/components/Editor';
import { PasswordPrompt } from '@/components/PasswordPrompt';
import { useWebSocket, PadMeta } from '@/hooks/useWebSocket';
import { getCactusKey } from '@/lib/sessionStorage';

type PadState = 'loading' | 'password_required' | 'ready' | 'error';

export default function PadPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [padState, setPadState] = useState<PadState>('loading');
  const [padMeta, setPadMeta] = useState<PadMeta | null>(null);
  const [content, setContent] = useState('');
  const [isEncrypted, setIsEncrypted] = useState(false);
  const [isIncorrectPassword, setIsIncorrectPassword] = useState(false);
  
  const updateTimeoutRef = useRef<NodeJS.Timeout>();
  const lastContentRef = useRef<string>('');

  // Validate slug
  useEffect(() => {
    const validSlugPattern = /^[a-zA-Z0-9_-]+$/;
    if (!slug || !validSlugPattern.test(slug)) {
      navigate('/');
    }
  }, [slug, navigate]);

  const handlePadMeta = useCallback((meta: PadMeta, wasPasswordRequired: boolean) => {
    setPadMeta(meta);
    setContent(meta.content);
    lastContentRef.current = meta.content;
    setIsEncrypted(wasPasswordRequired);
    setPadState('ready');
  }, []);

  const handlePadUpdated = useCallback((meta: PadMeta) => {
    setPadMeta(meta);
    // Only update content if it's different from what we're editing
    if (meta.content !== lastContentRef.current) {
      setContent(meta.content);
      lastContentRef.current = meta.content;
    }
    // Don't change isEncrypted state on updates - it's managed by handleEncryptChange
  }, []);

  const handlePasswordRequired = useCallback(() => {
    setPadState('password_required');
    setIsIncorrectPassword(false);
  }, []);

  const handleIncorrectPassword = useCallback(() => {
    setPadState('password_required');
    setIsIncorrectPassword(true);
  }, []);

  const handleError = useCallback((code: number) => {
    if (code === 200 || code === 300) {
      // Stay in ready state but user has been notified via toast
    }
  }, []);

  const { isConnected, sendGetPadMeta, sendUpdatePad } = useWebSocket({
    slug,
    onPadMeta: handlePadMeta,
    onPadUpdated: handlePadUpdated,
    onPasswordRequired: handlePasswordRequired,
    onIncorrectPassword: handleIncorrectPassword,
    onError: handleError,
  });

  const handlePasswordSubmit = (password: string) => {
    setIsIncorrectPassword(false);
    sendGetPadMeta(password);
  };

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    lastContentRef.current = newContent;

    // Debounce updates
    if (updateTimeoutRef.current) {
      clearTimeout(updateTimeoutRef.current);
    }

    updateTimeoutRef.current = setTimeout(() => {
      sendUpdatePad(newContent);
    }, 300);
  };

  const handleEncryptChange = (encrypted: boolean, password?: string) => {
    if (encrypted && password) {
      // Enable encryption
      sendUpdatePad(content, password);
      setIsEncrypted(true);
    } else {
      // Disable encryption
      sendUpdatePad(content, '');
      setIsEncrypted(false);
    }
  };

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  if (padState === 'loading') {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <div className="flex items-center justify-center flex-1">
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-muted-foreground">
              {isConnected ? 'Loading pad...' : 'Connecting...'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (padState === 'password_required') {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <nav className="flex items-center px-4 py-3 bg-navbar-bg border-b border-border">
          <div className="flex items-center gap-2">
            <a href="/" className="flex items-center gap-2">
              <span className="text-xl font-semibold tracking-tight">
                Cactus<span className="text-primary">Pad</span>
              </span>
            </a>
          </div>
        </nav>
        <div className="flex-1 container mx-auto px-4">
          <PasswordPrompt
            onSubmit={handlePasswordSubmit}
            isIncorrect={isIncorrectPassword}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <PadNavbar
        isEncrypted={isEncrypted}
        onEncryptChange={handleEncryptChange}
        createdAt={padMeta?.created_at || 0}
        updatedAt={padMeta?.updated_at || 0}
        expiresAt={padMeta?.expires_at || 0}
        currentUrl={currentUrl}
      />
      
      <main className="flex-1 flex flex-col p-4">
        <Editor
          content={content}
          onChange={handleContentChange}
          disabled={!isConnected}
        />
      </main>
    </div>
  );
}
