import {
	CanActivate,
	ExecutionContext,
	ForbiddenException,
	Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@prisma/client';
import { User } from '@prisma/client';

import { ROLES_KEY } from '../decorators/roles.decorator';

export interface AuthenticatedRequest extends Request {
	user: User & { roles: UserRole };
}

@Injectable()
export class RolesGuard implements CanActivate {
	public constructor(private readonly reflector: Reflector) {}

	public canActivate(context: ExecutionContext): boolean {
		const roles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
			context.getHandler(), // get params from guard assigned to method
			context.getClass(), // get params from guard assigned to class
		]);

		if (!roles) return true;

		const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

		if (!roles.includes(request.user.role)) {
			throw new ForbiddenException('Permission denied');
		}

		return true;
	}
}
