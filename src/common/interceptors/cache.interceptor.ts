import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Inject,
} from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import type { RedisClientType } from 'redis';

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  private readonly defaultTTL = 30;

  constructor(@Inject('REDIS_CLIENT') private redisClient: RedisClientType) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest();

    if(!req || req.method !== 'GET') {

    return next.handle();
    }

    const key = this.generateCacheKey(req);
    console.log(' Cache Key : ', key);

    try {
      const cahced = await this.redisClient.get(key);
      if (cahced) {
        console.log('Returned From Cache');
        return of(JSON.parse(cahced));
      }
    } catch (error) {
      console.log('Redis Read Error', error);
    }

    return next.handle().pipe(
      tap(async (response) => {
        try {
          const value =
            typeof response === 'string' ? response : JSON.stringify(response);
          
          if (!this.redisClient.isOpen) {
             await this.redisClient.connect();
          }
          await this.redisClient.set(key, value, {
             expiration: { type: 'EX', value: this.defaultTTL },
          });
          console.log('Cashed Response Successfully')
        } catch (error) {
            console.log('Redis Write Error : ', error );
        }
      }),
    );

    }

    private generateCacheKey(req: any): string {
    const url = req.path ?? req.originalUrl ?? req.url ?? '';
    const queryPart = Object.keys(req.query || {}).length
      ? `${JSON.stringify(req.query)}`
      : '';

    const userPart = req.user?._id ? `:u:${req.user._id}` : '';

    return `http-cache:${req.method}:${url}${queryPart}${userPart}`;
  }
}