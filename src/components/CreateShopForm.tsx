import React, { useState } from 'react';

// Define our state interface based on M-02 requirements
interface ShopFormData {
    store_name: string;
    owner_name: string;
    owner_id_number: string;
    address: string;
    gps_lat: string | number;
    gps_lng: string | number;
    municipality: string;
    ward: string;
}

export const CreateShopForm = () => {
    const [formData, setFormData] = useState<ShopFormData>({
        store_name: '',
        owner_name: '',
        owner_id_number: '',
        address: '',
        gps_lat: '',
        gps_lng: '',
        municipality: '',
        ward: '',
    });

    const [geoStatus, setGeoStatus] = useState<string>('');

    // Handle standard text input changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Auto-capture GPS for field agents
    const handleAutoGPS = () => {
        setGeoStatus('Fetching location...');
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setFormData((prev) => ({
                        ...prev,
                        gps_lat: position.coords.latitude.toFixed(6),
                        gps_lng: position.coords.longitude.toFixed(6),
                    }));
                    setGeoStatus('Location captured!');
                },
                (error) => {
                    setGeoStatus(`Error: ${error.message}. Please enter manually.`);
                },
                { enableHighAccuracy: true, timeout: 10000 }
            );
        } else {
            setGeoStatus('Geolocation not supported. Please enter manually.');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In the next step, we will route this data to Dexie.js (Offline DB)
        console.log('Saving Shop Profile locally:', formData);
        alert('Shop Profile saved to offline storage!');
    };

    return (
        <div className="max-w-xl mx-auto p-4 bg-white shadow rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Create New Shop Profile</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Core Details */}
                <div>
                    <label className="block text-sm font-medium">Store Name</label>
                    <input type="text" name="store_name" required onChange={handleInputChange} className="mt-1 w-full border rounded p-2" />
                </div>

                <div>
                    <label className="block text-sm font-medium">Owner Name</label>
                    <input type="text" name="owner_name" required onChange={handleInputChange} className="mt-1 w-full border rounded p-2" />
                </div>

                <div>
                    <label className="block text-sm font-medium">Owner ID Number</label>
                    <input type="text" name="owner_id_number" required maxLength={13} pattern="\d{13}" placeholder="13-digit SA ID" onChange={handleInputChange} className="mt-1 w-full border rounded p-2" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Municipality</label>
                        <select name="municipality" required onChange={handleInputChange} className="mt-1 w-full border rounded p-2 bg-white">
                            <option value="">Select...</option>
                            <option value="uMhlathuze">uMhlathuze</option>
                            <option value="uMfolozi">uMfolozi</option>
                            <option value="Mtubatuba">Mtubatuba</option>
                            <option value="Hlabisa">Hlabisa</option>
                            <option value="Big 5 Hlabisa">Big 5 Hlabisa</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Ward</label>
                        <input type="text" name="ward" required placeholder="e.g., Ward 12" onChange={handleInputChange} className="mt-1 w-full border rounded p-2" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium">Structure Type</label>
                    <select name="structure_type" onChange={handleInputChange} className="mt-1 w-full border rounded p-2 bg-white">
                        <option value="">Select...</option>
                        <option value="Container">Container</option>
                        <option value="Brick & Mortar">Brick & Mortar</option>
                        <option value="Shack">Shack</option>
                        <option value="Mobile/Stall">Mobile/Stall</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* Location & GPS Section */}
                <div className="p-4 bg-gray-50 border rounded-md">
                    <h3 className="font-semibold mb-2">Location Details</h3>

                    <div className="mb-3">
                        <label className="block text-sm font-medium">Physical Address / Description</label>
                        <input type="text" name="address" placeholder="e.g., 123 Main St, near the clinic" onChange={handleInputChange} className="mt-1 w-full border rounded p-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                            <label className="block text-sm font-medium">Latitude</label>
                            <input type="number" step="any" name="gps_lat" value={formData.gps_lat} onChange={handleInputChange} className="mt-1 w-full border rounded p-2" placeholder="-29.333333" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Longitude</label>
                            <input type="number" step="any" name="gps_lng" value={formData.gps_lng} onChange={handleInputChange} className="mt-1 w-full border rounded p-2" placeholder="31.233333" />
                        </div>
                    </div>

                    <button type="button" onClick={handleAutoGPS} className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
                        📍 Auto-Capture GPS
                    </button>
                    {geoStatus && <p className="text-xs text-gray-600 mt-2">{geoStatus}</p>}
                </div>

                <button type="submit" className="w-full bg-green-600 text-white px-4 py-3 rounded font-bold hover:bg-green-700">
                    Save Shop Profile
                </button>
            </form>
        </div>
    );
};
