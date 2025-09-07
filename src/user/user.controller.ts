import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';
import { UserRole } from '@prisma/client';

import { Authorization } from '@/auth/decorators/authorization.decorator';
import { Authorized } from '@/auth/decorators/authorized.decorator';

import { UserService } from './user.service';

@Controller('user')
export class UserController {
	constructor(private readonly userService: UserService) {}

	@Authorization() // UserRole.ADMIN
	@HttpCode(HttpStatus.OK)
	@Get('profile')
	public async findProfile(@Authorized('id') userId: string) {
		return this.userService.findById(userId);
	}

	// ???
	@Authorization(UserRole.ADMIN) // UserRole.ADMIN
	@HttpCode(HttpStatus.OK)
	@Get('user/:id')
	public async findById(@Param('id') id: string) {
		return this.userService.findById(id);
	}
}
