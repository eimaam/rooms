import type { User } from '../schemas/auth.schema';
import type {IUser} from "../../../../../../packages/shared/src/index"

export interface AuthState {
    user: IUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;

    error: string | null

    updateUser: (user: Partial<IUser>) => void
}
