import {
	IsEmail,
	IsNotEmpty,
	IsOptional,
	IsString,
	MinLength,
} from 'class-validator';

export class LoginDto {
	@IsString({ message: 'Should be a string.' })
	@IsEmail({}, { message: 'Invalid email' })
	@IsNotEmpty({ message: 'Name is required.' })
	email: string;

	@IsString({ message: 'Should be a string.' })
	@IsNotEmpty({ message: 'Name is required.' })
	@MinLength(6, { message: 'Min 6 simbols' })
	password: string;

	@IsOptional()
	@IsString()
	code: string;
}
