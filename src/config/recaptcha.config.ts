import { ConfigService } from '@nestjs/config';
import { GoogleRecaptchaModuleOptions } from '@nestlab/google-recaptcha';
import { Request } from 'express';

import { isDev } from '@/libs/common/utils/is-dev.util';

interface IGoogleRecaptchaResponse extends Request {
	handlers?: { recaptcha?: string };
}

export const getRecaptchaConfig = (
	configService: ConfigService,
): GoogleRecaptchaModuleOptions => ({
	secretKey: configService.getOrThrow<string>('GOOGLE_RECAPTCHA_SECRET_KEY'),
	response: (req: IGoogleRecaptchaResponse) => req.handlers?.recaptcha ?? '',
	skipIf: isDev(configService),
});
