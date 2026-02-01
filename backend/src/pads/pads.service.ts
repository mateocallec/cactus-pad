import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import * as argon2 from 'argon2';
import * as crypto from 'crypto';

// Derive a 256-bit encryption key from environment variable
const DB_KEY = crypto
  .createHash('sha256')
  .update(process.env.DB_ENCRYPTION ?? '')
  .digest(); // 32 bytes

// Encrypt text using AES-256-GCM
function encrypt(text: string): string {
  const iv = crypto.randomBytes(12); // standard GCM IV
  const cipher = crypto.createCipheriv('aes-256-gcm', DB_KEY, iv);

  const encrypted = Buffer.concat([
    cipher.update(text, 'utf8'),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return [
    iv.toString('base64'),
    authTag.toString('base64'),
    encrypted.toString('base64'),
  ].join(':');
}

// Decrypt AES-256-GCM payload
function decrypt(payload: string): string {
  const [ivB64, tagB64, dataB64] = payload.split(':');

  const iv = Buffer.from(ivB64, 'base64');
  const authTag = Buffer.from(tagB64, 'base64');
  const encrypted = Buffer.from(dataB64, 'base64');

  const decipher = crypto.createDecipheriv('aes-256-gcm', DB_KEY, iv);
  decipher.setAuthTag(authTag);

  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString(
    'utf8',
  );
}

// Compute pad expiration date
function getExpirationDate(): Date {
  const envExpiration = Number(process.env.CACTUS_PAD_EXPIRATION);
  const seconds =
    !isNaN(envExpiration) && envExpiration > 0
      ? envExpiration
      : 2 * 24 * 60 * 60;
  return new Date(Date.now() + seconds * 1000);
}

@Injectable()
export class PadsService {
  constructor(private readonly prisma: PrismaService) {}

  // Fetch pad metadata, create if missing, verify password if protected
  async getPadMeta(slug: string, password?: string) {
    let pad = await this.prisma.pad.findUnique({ where: { slug } });

    if (!pad) {
      pad = await this.prisma.pad.create({
        data: {
          slug,
          content: encrypt(''),
          isProtected: false,
          expiresAt: getExpirationDate(),
        },
      });
    }

    if (pad.isProtected) {
      if (!password) return { code: 100 }; // Password required
      const valid = await argon2.verify(pad.passwordHash!, password);
      if (!valid) return { code: 101 }; // Invalid password
    }

    return {
      id: pad.id,
      slug: pad.slug,
      content: decrypt(pad.content),
      created_at: Math.floor(pad.createdAt.getTime() / 1000),
      updated_at: Math.floor(pad.updatedAt.getTime() / 1000),
      expires_at: pad.expiresAt
        ? Math.floor(pad.expiresAt.getTime() / 1000)
        : null,
    };
  }

  // Update pad content and optionally password, create if missing
  async updatePad(
    slug: string,
    content: string,
    password?: string,
    newPassword?: string,
  ) {
    let pad = await this.prisma.pad.findUnique({ where: { slug } });

    if (!pad) {
      pad = await this.prisma.pad.create({
        data: {
          slug,
          content: encrypt(content),
          isProtected: false,
          expiresAt: getExpirationDate(),
        },
      });
    }

    if (pad.isProtected) {
      if (!password) return { code: 200 }; // Password required
      const valid = await argon2.verify(pad.passwordHash!, password);
      if (!valid) return { code: 200 }; // Invalid password
    }

    // Handle password change
    let passwordHash = pad.passwordHash;
    let isProtected = pad.isProtected;

    if (newPassword !== undefined) {
      if (newPassword === '') {
        passwordHash = null;
        isProtected = false;
      } else {
        passwordHash = await argon2.hash(newPassword);
        isProtected = true;
      }
    }

    const updatedPad = await this.prisma.pad.update({
      where: { slug },
      data: {
        content: encrypt(content),
        passwordHash,
        isProtected,
        expiresAt: getExpirationDate(),
      },
    });

    return {
      id: updatedPad.id,
      slug: updatedPad.slug,
      content: decrypt(updatedPad.content),
      created_at: Math.floor(updatedPad.createdAt.getTime() / 1000),
      updated_at: Math.floor(updatedPad.updatedAt.getTime() / 1000),
      expires_at: updatedPad.expiresAt
        ? Math.floor(updatedPad.expiresAt.getTime() / 1000)
        : null,
    };
  }
}
