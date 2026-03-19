import Dexie, { type Table } from 'dexie';

// Define the TypeScript interface for our Shop record
export interface ShopRecord {
    shop_id: string; // The universally unique identifier
    store_name: string;
    owner_name: string;
    owner_id_number: string;
    address: string;
    gps_lat: number | string;
    gps_lng: number | string;
    municipality: string;
    ward: string;
    sync_status: 'pending' | 'synced'; // Crucial for our background sync later
    created_at: string;
}

export class NotoBaseDB extends Dexie {
    // Declare the tables
    shops!: Table<ShopRecord, string>;
    visits!: Table<any, string>; // We'll define the Visit interface in M-03

    constructor() {
        super('NotoBaseOfflineDB');

        // Define the schema (only indexed fields need to be specified here)
        // The first item is the primary key.
        this.version(1).stores({
            shops: 'shop_id, sync_status, municipality, ward',
            visits: 'visit_id, shop_id, sync_status, submitted_by'
        });
    }
}

export const db = new NotoBaseDB();
