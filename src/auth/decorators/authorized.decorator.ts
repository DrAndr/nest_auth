import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '@prisma/client';

import { AuthenticatedRequest } from '../interfaces';

export const Authorized = createParamDecorator(
	(userField: keyof User, ctx: ExecutionContext) => {
		const req = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
		const user = req.user;

		return userField ? user[userField] : user;
	},
);
