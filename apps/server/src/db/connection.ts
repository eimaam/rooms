import mongoose, { MongooseOptions } from 'mongoose';
import { config } from '@/config/envs';

const connectionOptions: MongooseOptions = {
    maxTimeMS: 30000,
    bufferTimeoutMS: 5000,
    allowDiskUse: true,
}

const MONGODB_URI = config.db.uri;

export const connectDB = async () => {

    if (!MONGODB_URI) {
        throw new Error('❌ MongoDB connection URI is not defined');
    }

    try {
        await mongoose.connect(MONGODB_URI, connectionOptions);

        mongoose.connection.on('connected', () => {
            console.log('✅ MongoDB connected successfully');
        });

        mongoose.connection.on('error', (error) => {
            console.error('❌ MongoDB connection error:', error);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('❌ MongoDB disconnected');
        });

    } catch (error: any) {
        if (error instanceof Error) {
            console.error('❌ MongoDB connection error:', error.message);
        } else {
            console.error('❌ MongoDB connection error:', error);
        }
        process.exit(1);
    }
};
