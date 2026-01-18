import dotenv from 'dotenv';
dotenv.config();

import { NodeEnvEnum } from '@rooms/shared';


export const config = {
    environment: (process.env.NODE_ENV as NodeEnvEnum) || NodeEnvEnum.development,
    port: parseInt(process.env.PORT || '8000', 10),
    db: {
        uri: process.env.NODE_ENV === NodeEnvEnum.development
            ? process.env.DEV_MONGODB_URI || 'mongodb://localhost:27017/rooms_dev'
            : process.env.PROD_MONGODB_URI || 'mongodb://localhost:27017/rooms',
    },
    auth: {
        jwtSecret: process.env.JWT_SECRET || 'mygoddamnsecret',
        jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'supersupergoddamnsecretroooooomies',
        accessTokenExpiry: process.env.ACCESS_TOKEN_EXPIRY || '15m',
        refreshTokenExpiry: process.env.REFRESH_TOKEN_EXPIRY || '7d',
    },
    clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

export type Config = typeof config;
