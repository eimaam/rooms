import { create } from 'zustand';
import { devtools, persist, createJSONStorage } from "zustand/middleware"
import type { AuthState } from '../types/auth.types';
import { tokenStorage } from '@/lib/tokenStorage';
import type { IUser } from '@rooms/shared';

interface AuthStore extends AuthState {
    login: (email: string) => Promise<void>;
    logout: () => void;
}

const useAuthStoreBase = create<AuthStore>()(
    persist(
        (set, get) => ({
            // state
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            // actions
            login: async (email: string) => {
                set({ isLoading: true, error: null });
                
                try {
                    const mockUser = {
                        _id: "xxx",
                        email: email || "hello@joinrooms.xyz",
                        fullName: "Head in Charge!!",
                        username: "eimaam.dev",
                        createdAt: new Date(),
                        updatedAt: new Date()
                    }

                    set({
                        user: mockUser,
                        isLoading: false,
                        isAuthenticated: true
                    })

                } catch (error: any) {
                    console.log("Error login in")
                    set({
                        error: error.message,
                        isLoading: false
                    })
                }
            },
            logout: () => {
                try {
                    const response = {
                        user: null,
                        isLoading: false,
                        isAuthenticated: false,
                        error: null
                    }
                    set(response)
                    tokenStorage.clearAll()

                } catch (error) {
                    console.error("there was a problem logging out")
                }
            },
            updateUser: (newData: Partial<IUser>) => set((state) => ({
                user: state.user ? { ...state.user, ...newData } : null
            }))
        }),
        {
            name: "auth-storage",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                user: state.user, isAuthenticated: state.isAuthenticated
            })
        }
    )
)


export const useUser = () => useAuthStoreBase((s) => s.user);
export const useIsAuth = () => useAuthStoreBase((s) => s.isAuthenticated);

export const useAuthActions = () => ({
  login: useAuthStoreBase.getState().login,
  logout: useAuthStoreBase.getState().logout,
});

export const getAuth = () => useAuthStoreBase.getState();
