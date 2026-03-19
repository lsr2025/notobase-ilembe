// TypeScript Interfaces for M1-M3

export interface UserProfile {
    employee_id: string; // e.g., YMS-P-001
    full_name: string;
    role: 'Agent' | 'Supervisor' | 'DC' | 'Exco' | 'DataCapturer';
    municipality: string;
    ward: string;
    created_at?: string;
}

export interface Shop {
    shop_id: string; // UUID
    store_name: string;
    owner_name: string;
    owner_id_number: string;
    gps_lat: number;
    gps_lng: number;
    municipality: string;
    ward: string;
    structure_type: string;
    created_at?: string;
}

export type ComplianceTier = 'GREEN' | 'AMBER' | 'RED';

export interface Visit {
    visit_id: string; // UUID
    shop_id: string;
    visit_date: string; // ISO date string
    visit_number: number; // Auto-increments per shop
    submitted_by: string; // Employee ID
    team_members: string[]; // Array of Employee IDs
    compliance_score: number; // 0-100
    tier: ComplianceTier; // GREEN (>90), AMBER (70-90), RED (<70)
    responses: Record<string, unknown>; // Part 1 & 2 checklist data as JSONB
}
