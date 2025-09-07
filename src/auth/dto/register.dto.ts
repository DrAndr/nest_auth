import {
	IsEmail,
	IsNotEmpty,
	IsString,
	MinLength,
	Validate,
} from 'class-validator';

import IsPasswordMatchingConstraint from '@/libs/common/decorators/is-password-matching-constraint';

export default class RegisterDto {
	@IsString({ message: 'Should be a string.' })
	@IsNotEmpty({ message: 'Name is required.' })
	name: string;

	@IsString({ message: 'Should be a string.' })
	@IsEmail({}, { message: 'Invalid email' })
	@IsNotEmpty({ message: 'Name is required.' })
	email: string;

	@IsString({ message: 'Should be a string.' })
	@IsNotEmpty({ message: 'Name is required.' })
	@MinLength(6, { message: 'Min 6 simbols' })
	password: string;

	@IsString({ message: 'Should be a string.' })
	@IsNotEmpty({ message: 'Name is required.' })
	@MinLength(6, { message: 'Min 6 simbols' })
	@Validate(IsPasswordMatchingConstraint, { message: 'Passwords not the same' })
	passwordRepeat: string;
}
