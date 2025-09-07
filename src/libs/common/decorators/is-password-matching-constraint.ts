import {
	ValidationArguments,
	ValidatorConstraint,
	ValidatorConstraintInterface,
} from 'class-validator';

import RegistedPdo from '@/auth/dto/register.dto';

@ValidatorConstraint({ name: 'IsPasswordMatching', async: false })
export default class IsPasswordMatchingConstraint
	implements ValidatorConstraintInterface
{
	validate(
		repeatePassword: string,
		args?: ValidationArguments,
	): Promise<boolean> | boolean {
		const obj = args?.object as RegistedPdo;
		return obj.password === repeatePassword;
	}

	defaultMessage?(args?: ValidationArguments): string {
		throw new Error('Passwords not matching.');
	}
}
