import mongoose from 'mongoose';

/**
 * Executes a function within a Mongoose transaction.
 */
export const withTransaction = async <T>(
    fn: (session: mongoose.ClientSession) => Promise<T>
): Promise<T> => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const result = await fn(session);
        await session.commitTransaction();
        return result;
    } catch (error) {
        await session.abortTransaction();
        throw error;
    } finally {
        session.endSession();
    }
};
