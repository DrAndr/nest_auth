import { Injectable, NotFoundException } from '@nestjs/common';
// import { Account } from '@prisma/__generated__';
import { Account, AuthMethod, User } from '@prisma/client';
import { hash } from 'argon2';

import { PrismaService } from '@/prisma/prisma.service';

export interface IUser {
	id: string;
	isTwoFactorEnabled: boolean;
	role: string;
	createdAt: Date;
	updatedAt: Date;
	account: Account[];
	email: string;
	displayNmae: string;
	picture: string;
	isVerified: boolean;
	method: string;
}

@Injectable()
export class UserService {
	public constructor(private readonly prismaservice: PrismaService) {}

	public async findById(id: string) {
		const user = await this.prismaservice?.user?.findUnique({
			where: { id },
			include: { account: true },
		});

		if (!user) {
			throw new NotFoundException('User not found');
		}

		return user;
	}

	public async findByEmail(email: string) {
		return await this.prismaservice.user.findUnique({
			where: { email },
			include: { account: true },
		});
	}

	public async create(
		email,
		password,
		displayNmae,
		picture = '',
		isVerified = false,
		method = AuthMethod.CREDENTIALS,
	): Promise<User & { account: Account[] }> {
		return await this.prismaservice.user.create({
			data: {
				email,
				password: password ? await hash(password) : '',
				displayNmae,
				picture,
				isVerified,
				method,
			},
			include: { account: true },
		});
	}
}
