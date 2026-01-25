export type NodeEnv = 'development' | 'production' | 'test';

export const NodeEnvEnum = {
    development : 'development',
    production : 'production',
    test : 'test',
}

// user
export interface IUser {
    _id: string;
    email: string;
    avatarUrl?: string
    fullName: string;
    username: string;
    createdAt: Date;
    updatedAt: Date;
}