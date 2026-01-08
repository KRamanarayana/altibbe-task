// Mock product data for Hedamo Product Disclosure System

export const categories = [
    'Textiles',
    'Electronics',
    'Food & Beverage',
    'Cosmetics',
    'Furniture',
    'Pharmaceuticals'
];

export const statuses = ['Draft', 'Submitted', 'Published'];

export const products = [
    {
        id: 1,
        name: 'Organic Cotton T-Shirt',
        category: 'Textiles',
        producer: 'EcoWear Manufacturing Ltd.',
        status: 'Published',
        lastUpdated: '2026-01-05T14:30:00Z',
        declaredBy: 'Sarah Chen',
        declaredDate: '2026-01-02T10:15:00Z',
        evidenceCount: 3,
        versions: [
            {
                version: 2,
                date: '2026-01-05T14:30:00Z',
                status: 'Published',
                changes: 'Updated material composition details'
            },
            {
                version: 1,
                date: '2026-01-02T10:15:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer declares 100% organic cotton sourced from certified farms in India. Material composition and processing methods disclosed.'
    },
    {
        id: 2,
        name: 'Wireless Bluetooth Headphones',
        category: 'Electronics',
        producer: 'SoundTech Industries',
        status: 'Published',
        lastUpdated: '2026-01-06T09:20:00Z',
        declaredBy: 'Michael Rodriguez',
        declaredDate: '2025-12-28T16:45:00Z',
        evidenceCount: 5,
        versions: [
            {
                version: 3,
                date: '2026-01-06T09:20:00Z',
                status: 'Published',
                changes: 'Added battery lifecycle information'
            },
            {
                version: 2,
                date: '2026-01-03T11:00:00Z',
                status: 'Published',
                changes: 'Updated component sourcing details'
            },
            {
                version: 1,
                date: '2025-12-28T16:45:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer states materials include ABS plastic housing, lithium-ion battery, and electronic components. Manufacturing location and processes disclosed.'
    },
    {
        id: 3,
        name: 'Cold-Pressed Olive Oil',
        category: 'Food & Beverage',
        producer: 'Mediterranean Harvest Co.',
        status: 'Submitted',
        lastUpdated: '2026-01-04T13:10:00Z',
        declaredBy: 'Elena Papadopoulos',
        declaredDate: '2026-01-04T13:10:00Z',
        evidenceCount: 2,
        versions: [
            {
                version: 1,
                date: '2026-01-04T13:10:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer reports extra virgin olive oil from Greek olive groves. Processing method and origin information provided.'
    },
    {
        id: 4,
        name: 'Natural Face Serum',
        category: 'Cosmetics',
        producer: 'PureGlow Beauty Labs',
        status: 'Published',
        lastUpdated: '2026-01-03T15:45:00Z',
        declaredBy: 'Dr. Amelia Foster',
        declaredDate: '2025-12-30T08:30:00Z',
        evidenceCount: 4,
        versions: [
            {
                version: 2,
                date: '2026-01-03T15:45:00Z',
                status: 'Published',
                changes: 'Added ingredient sourcing documentation'
            },
            {
                version: 1,
                date: '2025-12-30T08:30:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer declares natural ingredients including hyaluronic acid, vitamin C, and botanical extracts. Full ingredient list and concentrations disclosed.'
    },
    {
        id: 5,
        name: 'Ergonomic Office Chair',
        category: 'Furniture',
        producer: 'ComfortWork Solutions',
        status: 'Draft',
        lastUpdated: '2026-01-07T10:00:00Z',
        declaredBy: 'James Thompson',
        declaredDate: '2026-01-07T10:00:00Z',
        evidenceCount: 1,
        versions: [
            {
                version: 1,
                date: '2026-01-07T10:00:00Z',
                status: 'Draft',
                changes: 'Initial draft created'
            }
        ],
        description: 'Producer states materials include steel frame, polyurethane foam padding, and recycled fabric upholstery. Assembly location disclosed.'
    },
    {
        id: 6,
        name: 'Vitamin D3 Supplement',
        category: 'Pharmaceuticals',
        producer: 'HealthFirst Nutraceuticals',
        status: 'Published',
        lastUpdated: '2026-01-02T11:30:00Z',
        declaredBy: 'Dr. Priya Sharma',
        declaredDate: '2025-12-27T14:20:00Z',
        evidenceCount: 6,
        versions: [
            {
                version: 2,
                date: '2026-01-02T11:30:00Z',
                status: 'Published',
                changes: 'Updated manufacturing facility information'
            },
            {
                version: 1,
                date: '2025-12-27T14:20:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer reports cholecalciferol (Vitamin D3) sourced from lanolin. Dosage, excipients, and manufacturing standards disclosed.'
    },
    {
        id: 7,
        name: 'Bamboo Cutting Board',
        category: 'Furniture',
        producer: 'Sustainable Kitchen Co.',
        status: 'Published',
        lastUpdated: '2026-01-01T16:00:00Z',
        declaredBy: 'Lin Wei',
        declaredDate: '2025-12-29T09:00:00Z',
        evidenceCount: 2,
        versions: [
            {
                version: 2,
                date: '2026-01-01T16:00:00Z',
                status: 'Published',
                changes: 'Added bamboo sourcing certification details'
            },
            {
                version: 1,
                date: '2025-12-29T09:00:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer declares 100% Moso bamboo from managed forests. Finishing treatment and adhesive information provided.'
    },
    {
        id: 8,
        name: 'Smartphone Screen Protector',
        category: 'Electronics',
        producer: 'ShieldTech Accessories',
        status: 'Submitted',
        lastUpdated: '2026-01-06T12:15:00Z',
        declaredBy: 'Kevin Park',
        declaredDate: '2026-01-06T12:15:00Z',
        evidenceCount: 1,
        versions: [
            {
                version: 1,
                date: '2026-01-06T12:15:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer states tempered glass material with oleophobic coating. Manufacturing process and material specifications disclosed.'
    },
    {
        id: 9,
        name: 'Artisan Dark Chocolate Bar',
        category: 'Food & Beverage',
        producer: 'Cocoa Craft Chocolatiers',
        status: 'Published',
        lastUpdated: '2026-01-05T08:45:00Z',
        declaredBy: 'Isabella Martinez',
        declaredDate: '2026-01-03T13:30:00Z',
        evidenceCount: 3,
        versions: [
            {
                version: 2,
                date: '2026-01-05T08:45:00Z',
                status: 'Published',
                changes: 'Updated cocoa bean origin details'
            },
            {
                version: 1,
                date: '2026-01-03T13:30:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer reports 72% cacao content from single-origin Ecuadorian beans. Ingredient list and processing methods disclosed.'
    },
    {
        id: 10,
        name: 'Anti-Aging Night Cream',
        category: 'Cosmetics',
        producer: 'Derma Luxe Skincare',
        status: 'Draft',
        lastUpdated: '2026-01-07T09:30:00Z',
        declaredBy: 'Dr. Sophie Laurent',
        declaredDate: '2026-01-07T09:30:00Z',
        evidenceCount: 0,
        versions: [
            {
                version: 1,
                date: '2026-01-07T09:30:00Z',
                status: 'Draft',
                changes: 'Initial draft created'
            }
        ],
        description: 'Producer declares active ingredients including retinol, peptides, and ceramides. Formulation details being compiled.'
    },
    {
        id: 11,
        name: 'Merino Wool Sweater',
        category: 'Textiles',
        producer: 'Alpine Knitwear Ltd.',
        status: 'Published',
        lastUpdated: '2025-12-31T14:20:00Z',
        declaredBy: 'Hans Mueller',
        declaredDate: '2025-12-28T10:00:00Z',
        evidenceCount: 4,
        versions: [
            {
                version: 2,
                date: '2025-12-31T14:20:00Z',
                status: 'Published',
                changes: 'Added wool sourcing and animal welfare information'
            },
            {
                version: 1,
                date: '2025-12-28T10:00:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer states 100% Merino wool from New Zealand sheep farms. Fiber processing and dyeing methods disclosed.'
    },
    {
        id: 12,
        name: 'LED Desk Lamp',
        category: 'Electronics',
        producer: 'BrightSpace Lighting',
        status: 'Published',
        lastUpdated: '2026-01-04T11:00:00Z',
        declaredBy: 'Rachel Kim',
        declaredDate: '2026-01-01T15:30:00Z',
        evidenceCount: 3,
        versions: [
            {
                version: 2,
                date: '2026-01-04T11:00:00Z',
                status: 'Published',
                changes: 'Updated LED specifications and energy efficiency data'
            },
            {
                version: 1,
                date: '2026-01-01T15:30:00Z',
                status: 'Submitted',
                changes: 'Initial disclosure submission'
            }
        ],
        description: 'Producer reports LED components, aluminum housing, and electronic controls. Power consumption and material composition disclosed.'
    }
];

// Helper function to format dates
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
};

// Helper function to get relative time
export const getRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;

    return formatDate(dateString);
};
