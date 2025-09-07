import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import connectRedis from 'connect-redis';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import IoRedis from 'ioredis';

import { AppModule } from './app.module';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
	const RedisStore = connectRedis(session);

	const config = app.get(ConfigService);
	const redis = new IoRedis({
		port: parseInt(config.getOrThrow('REDIS_PORT')), // Redis port
		host: config.getOrThrow('REDIS_HOST'), // Redis host
		// username: config.getOrThrow('REDIS_USER'), // needs Redis >= 6
		password: config.getOrThrow('REDIS_PASSWORD'),
		db: 0, // Defaults to 0
	});

	app.use(cookieParser(config.getOrThrow<string>('COOKIES_SECRET')));

	app.useGlobalPipes(
		new ValidationPipe({
			transform: true,
		}),
	);

	app.use(
		session({
			secret: config.getOrThrow<string>('SESSION_SECRET'),
			name: config.getOrThrow<string>('SESSION_NAME'),
			resave: true,
			saveUninitialized: false,
			cookie: {
				domain: config.getOrThrow<string>('SESSION_DOMAIN'),
				maxAge: parseInt(config.getOrThrow<string>('SESSION_MAX_AGE')),
				httpOnly: config.getOrThrow<string>('SESSION_HTTP_ONLY') === 'true',
				secure: false, //config.getOrThrow<string>('SESSION_HTTP_ONLY') === 'true',
				sameSite: 'lax',
			},
			store: new RedisStore({
				client: redis,
				prefix: config.getOrThrow<string>('SESSION_FOLDER'),
				ttl: 60 * 60 * 24,
			}),
		}),
	);

	app.enableCors({
		origin: config.getOrThrow<string>('ALLOWED_ORIGIN'),
		credentials: true,
		exposedHeaders: ['set-cookie'],
	});

	await app.listen(process.env.PORT ?? config.getOrThrow('APPLICATION_PORT'));
}

bootstrap();
