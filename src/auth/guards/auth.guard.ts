import {
	CanActivate,
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from '@nestjs/common';

import { UserService } from '@/user/user.service';

import { AuthenticatedRequest } from '../interfaces';

@Injectable() // Forgot to add and catche error, this.userService was === undefined
export class AuthGuard implements CanActivate {
	public constructor(private readonly userService: UserService) {}

	public async canActivate(context: ExecutionContext): Promise<boolean> {
		const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

		const userId = request.session?.userId;

		if (typeof userId === 'undefined') {
			throw new UnauthorizedException('Unauthorized');
		}
		console.log('this.userService', this.userService); // undefined
		const user = await this.userService.findById(userId);

		if (!user) {
			throw new UnauthorizedException('User not found');
		}

		request.user = user;

		return true;
	}
}
