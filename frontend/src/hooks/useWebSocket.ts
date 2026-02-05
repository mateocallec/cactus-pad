import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getCactusKey,
  setCactusKey,
  removeCactusKey,
  updateCactusKeyPassword,
} from '@/lib/sessionStorage';
import { toast } from '@/hooks/use-toast';
import { DOMAIN, USE_TLS, WS_PORT } from '@/config/env';

export interface PadMeta {
  id: string;
  slug: string;
  content: string;
  created_at: number;
  updated_at: number;
  expires_at: number;
}

interface WebSocketMessage {
  event?: string;
  code?: number;
  id?: string;
  slug?: string;
  content?: string;
  created_at?: number;
  updated_at?: number;
  expires_at?: number;
}

interface UseWebSocketOptions {
  slug: string;
  onPadMeta: (meta: PadMeta, wasPasswordRequired: boolean) => void;
  onPadUpdated: (meta: PadMeta) => void;
  onPasswordRequired: () => void;
  onIncorrectPassword: () => void;
  onError: (code: number) => void;
}

const WS_URL =
  (USE_TLS == true || USE_TLS === 'true' ? 'wss' : 'ws') +
  '://' +
  DOMAIN +
  ':' +
  (WS_PORT || '2101') +
  '/ws';

export function useWebSocket({
  slug,
  onPadMeta,
  onPadUpdated,
  onPasswordRequired,
  onIncorrectPassword,
  onError,
}: UseWebSocketOptions) {
  const wsRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();
  const pendingPasswordRef = useRef<string | null>(null);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    setIsConnecting(true);

    try {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        setIsConnecting(false);

        // Request pad meta on connection
        const cachedKey = getCactusKey(slug);
        const request: Record<string, string> = {
          event: 'getPadMeta',
          slug,
        };

        if (cachedKey?.password) {
          request.password = cachedKey.password;
        }

        ws.send(JSON.stringify(request));
      };

      ws.onmessage = (event) => {
        try {
          const data: WebSocketMessage = JSON.parse(event.data);

          // Handle status codes
          if (data.code !== undefined) {
            switch (data.code) {
              case 0: // Pad retrieved successfully
              case 1: // Pad updated successfully
                // These are success codes, handled below
                break;
              case 100: // Password required
                onPasswordRequired();
                return;
              case 101: // Incorrect password
                removeCactusKey(slug);
                onIncorrectPassword();
                return;
              case 200: // Unknown error (likely password changed)
                toast({
                  title: 'Save failed',
                  description: 'An unknown error occurred.',
                  variant: 'destructive',
                });
                onError(200);
                return;
              case 300: // Critical error
                toast({
                  title: 'Server error',
                  description:
                    'A critical error occurred. Please try again later.',
                  variant: 'destructive',
                });
                onError(300);
                return;
            }
          }

          // Handle events
          if (data.event === 'padUpdated') {
            if (data.id && data.slug && data.content !== undefined) {
              onPadUpdated({
                id: data.id,
                slug: data.slug,
                content: data.content,
                created_at: data.created_at || 0,
                updated_at: data.updated_at || 0,
                expires_at: data.expires_at || 0,
              });
            }
            return;
          }

          // Handle successful pad meta response
          if (data.id && data.slug) {
            const wasPasswordRequired =
              !!pendingPasswordRef.current || !!getCactusKey(slug)?.password;

            // Save key to session storage
            const keyData = {
              id: data.id,
              slug: data.slug,
              ...(pendingPasswordRef.current && {
                password: pendingPasswordRef.current,
              }),
            };
            setCactusKey(keyData);
            pendingPasswordRef.current = null;

            onPadMeta(
              {
                id: data.id,
                slug: data.slug,
                content: data.content || '',
                created_at: data.created_at || 0,
                updated_at: data.updated_at || 0,
                expires_at: data.expires_at || 0,
              },
              wasPasswordRequired,
            );
          }
        } catch {
          console.error('Failed to parse WebSocket message');
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        setIsConnecting(false);

        // Attempt to reconnect after 3 seconds
        reconnectTimeoutRef.current = setTimeout(() => {
          connect();
        }, 3000);
      };

      ws.onerror = () => {
        setIsConnecting(false);
      };
    } catch {
      setIsConnecting(false);
    }
  }, [
    slug,
    onPadMeta,
    onPadUpdated,
    onPasswordRequired,
    onIncorrectPassword,
    onError,
  ]);

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsConnected(false);
  }, []);

  const sendGetPadMeta = useCallback(
    (password?: string) => {
      if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;

      if (password) {
        pendingPasswordRef.current = password;
      }

      const request: Record<string, string> = {
        event: 'getPadMeta',
        slug,
      };

      if (password) {
        request.password = password;
      }

      wsRef.current.send(JSON.stringify(request));
    },
    [slug],
  );

  const sendUpdatePad = useCallback(
    (content: string, newPassword?: string) => {
      if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;

      const cachedKey = getCactusKey(slug);
      const request: Record<string, string> = {
        event: 'updatePad',
        slug,
        content,
      };

      if (cachedKey?.password) {
        request.password = cachedKey.password;
      }

      if (newPassword !== undefined) {
        request.new_password = newPassword;
        // Update session storage
        if (newPassword) {
          updateCactusKeyPassword(slug, newPassword);
        } else {
          updateCactusKeyPassword(slug, undefined);
        }
      }

      wsRef.current.send(JSON.stringify(request));
    },
    [slug],
  );

  useEffect(() => {
    connect();
    return () => disconnect();
  }, [connect, disconnect]);

  return {
    isConnected,
    isConnecting,
    sendGetPadMeta,
    sendUpdatePad,
    reconnect: connect,
  };
}
