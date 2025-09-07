import { UserRole } from '@prisma/client';
import { User } from '@prisma/client';

export interface AuthenticatedRequest extends Request {
	user: User & { role: UserRole };
	session?: { userId: string };
}
