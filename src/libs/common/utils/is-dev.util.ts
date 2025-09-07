import { ConfigService } from '@nestjs/config';

export const isDev = (configService: ConfigService): boolean => {
	console.log("configService.get('NODE_ENV')", configService.get('NODE_ENV'));
	return configService.get('NODE_ENV') === 'development';
};

export const IS_DEV_ENV: boolean = process.env.NODE_ENV === 'development';
