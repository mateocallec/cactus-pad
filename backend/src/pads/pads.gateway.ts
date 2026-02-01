import { Injectable, OnModuleInit } from '@nestjs/common';
import { PadsService } from './pads.service.js';
import ws, { WebSocketServer } from 'ws';

// Type definition for a WebSocket with optional padSlug
type PadSocket = ws & { padSlug?: string };

// Reserved slugs that cannot be used for pads
const RESERVED_SLUGS = [
  'admin',
  'login',
  'api',
  'ws',
  'v0',
  'v1',
  'v2',
  'v3',
  'v4',
  'v5',
  'v6',
  'v7',
  'v8',
  'v9',
  'settings',
  'dashboard',
  'root',
  'system',
];

@Injectable()
export class PadsGateway implements OnModuleInit {
  private wss: WebSocketServer;

  constructor(private readonly padsService: PadsService) {}

  onModuleInit() {
    this.wss = new WebSocketServer({ port: 2101, path: '/ws' });

    this.wss.on('connection', (socket: PadSocket) => {
      socket.on('message', async (message: ws.RawData) => {
        try {
          const data = JSON.parse(message.toString());

          // Reject reserved slugs
          if (data.slug && RESERVED_SLUGS.includes(data.slug.toLowerCase())) {
            socket.send(JSON.stringify({ code: 200 }));
            return;
          }

          // Handle pad metadata request
          if (data.event === 'getPadMeta') {
            socket.padSlug = data.slug;
            const response = await this.padsService.getPadMeta(
              data.slug,
              data.password,
            );
            socket.send(JSON.stringify(response));
          }

          // Handle pad content update
          if (data.event === 'updatePad') {
            const updatedPad = await this.padsService.updatePad(
              data.slug,
              data.content,
              data.password,
              data.new_password,
            );

            if ('code' in updatedPad) {
              socket.send(JSON.stringify(updatedPad));
            } else {
              socket.send(JSON.stringify({ code: 1 }));

              // Broadcast update to other clients on the same pad
              this.wss.clients.forEach((client) => {
                const c = client as PadSocket;
                if (
                  c !== socket &&
                  c.readyState === ws.OPEN &&
                  c.padSlug === data.slug
                ) {
                  c.send(JSON.stringify(updatedPad));
                }
              });
            }
          }
        } catch (err) {
          console.error('WebSocket message error:', err);
        }
      });
    });
  }
}
