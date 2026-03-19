import { useState, useEffect, useCallback } from 'react';
import { db } from '../lib/db';
import { supabase } from '../lib/supabase';
import type { UserProfile } from '../types';

interface AuthState {
    user: UserProfile | null;
    isLoading: boolean;
    error: string | null;
}

/**
 * useAuth — Authenticates an employee by their Employee ID
 *
 * Checks the Employee ID against the pre-loaded staff register
 * stored in the local Dexie DB (synced from Supabase profiles table).
 * Falls back to Supabase if not found locally.
 */
export function useAuth() {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        isLoading: false,
        error: null,
    });

    // Check for a previously authenticated user on mount
    useEffect(() => {
        const storedEmployeeId = localStorage.getItem('notobase_employee_id');
        if (storedEmployeeId) {
            login(storedEmployeeId);
        }
    }, []);

    const login = useCallback(async (employeeId: string) => {
        setAuthState({ user: null, isLoading: true, error: null });

        try {
            // 1. Check local Dexie DB first (offline-capable)
            let profile = await db.table('profiles').get({ employee_id: employeeId }) as UserProfile | undefined;

            // 2. If not found locally, try Supabase
            if (!profile) {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('employee_id', employeeId)
                    .single();

                if (error || !data) {
                    setAuthState({
                        user: null,
                        isLoading: false,
                        error: 'Employee ID not found in staff register.',
                    });
                    return;
                }

                // Cache the profile locally for offline access
                profile = data as UserProfile;
                await db.table('profiles').put(profile);
            }

            // 3. Store the employee ID for session persistence
            localStorage.setItem('notobase_employee_id', employeeId);

            setAuthState({
                user: profile,
                isLoading: false,
                error: null,
            });
        } catch (err) {
            setAuthState({
                user: null,
                isLoading: false,
                error: 'Authentication failed. Please try again.',
            });
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('notobase_employee_id');
        setAuthState({ user: null, isLoading: false, error: null });
    }, []);

    return {
        user: authState.user,
        isLoading: authState.isLoading,
        error: authState.error,
        login,
        logout,
    };
}
