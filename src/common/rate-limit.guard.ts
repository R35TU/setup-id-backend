import {
  type CanActivate,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const RATE_LIMIT_KEY = 'rate_limit_options';

export interface RateLimitOptions {
  limit: number;
  ttlMs: number;
}

export const RateLimit = (limit: number, ttlMs: number) =>
  SetMetadata(RATE_LIMIT_KEY, { limit, ttlMs });

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly hits = new Map<string, RateLimitEntry>();

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const options = this.reflector.getAllAndOverride<RateLimitOptions>(
      RATE_LIMIT_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!options) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      headers?: Record<string, string | string[] | undefined>;
      ip?: string;
      path?: string;
      originalUrl?: string;
    }>();

    const forwarded = request.headers?.['x-forwarded-for'];
    const rawIp = Array.isArray(forwarded)
      ? forwarded[0]
      : forwarded?.split(',')[0]?.trim();
    const clientIp = rawIp || request.ip || 'unknown';
    const routePath = request.path || request.originalUrl || 'default';
    const key = `${clientIp}:${routePath}`;
    const now = Date.now();

    const current = this.hits.get(key);
    if (!current || now >= current.resetAt) {
      this.hits.set(key, { count: 1, resetAt: now + options.ttlMs });
      return true;
    }

    if (current.count >= options.limit) {
      throw new HttpException(
        'Terlalu banyak percobaan permintaan. Coba lagi dalam 1 menit.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    current.count += 1;
    this.hits.set(key, current);
    return true;
  }
}
