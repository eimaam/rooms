import { z } from 'zod';


export * from './types';

// auth schemas
export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const RegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;

// chat schemas
export const MessageSchema = z.object({
  _id: z.string(),
  content: z.string().min(1),
  senderId: z.string(),
  roomId: z.string(),
  timestamp: z.date(),
});

export type Message = z.infer<typeof MessageSchema>;

// room schemas
export const RoomSchema = z.object({
  _id: z.string(),
  name: z.string().min(1),
  inviteLink: z.string(),
  members: z.array(z.string()),
});

export type Room = z.infer<typeof RoomSchema>;
