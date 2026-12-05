import type { Category, Product } from "./types";

export const catalogCategories: Category[] = [
  {
    "id": "bank-range",
    "name": "Heavy Duty Bank Lockers",
    "slug": "bank-range",
    "description": "Safe deposit locker cabinets, bank vaults and treasury-grade protection.",
    "image": "/products/10-FOR-WEB-02.jpg"
  },
  {
    "id": "steel-locker-fire-proof",
    "name": "Fireproof Steel Lockers",
    "slug": "steel-locker-fire-proof",
    "description": "Fire-resistant cash safes, double-door almirahs and insulated document vaults.",
    "image": "/products/30-FOR-WEB-01.jpg"
  },
  {
    "id": "electronic-lockers",
    "name": "Electronic & Biometric Safes",
    "slug": "electronic-lockers",
    "description": "Fingerprint biometric safes, digital keypads and dual-access smart lockers.",
    "image": "/products/27-FOR-WEB-01.jpg"
  },
  {
    "id": "doors",
    "name": "Strong Room & Fire Doors",
    "slug": "doors",
    "description": "Heavy-duty strong room vault doors with folding grills and emergency exit doors.",
    "image": "/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-1.jpg"
  },
  {
    "id": "floor-drop-safe",
    "name": "Cash & Floor Drop Safes",
    "slug": "floor-drop-safe",
    "description": "Heavy-duty cash safes and floor-mountable deposit safes for retail and commercial use.",
    "image": "/products/35-FOR-WEB.jpg"
  },
  {
    "id": "jewellery-lockers",
    "name": "Jewellery Safes & Counters",
    "slug": "jewellery-lockers",
    "description": "High-security multi-door jewellery safes and armoured showroom counters.",
    "image": "/products/am-safe-jewellery-safe-1.jpg"
  },
  {
    "id": "office-range",
    "name": "Office Cabinets & Staff Lockers",
    "slug": "office-range",
    "description": "Fire-resistant filing cabinets, multi-bin staff lockers and steel office almirahs.",
    "image": "/products/am-safe-fireproof-file-cabinet-for-office-2.jpg"
  },
  {
    "id": "safe-locks",
    "name": "Safe Locks & Access Systems",
    "slug": "safe-locks",
    "description": "Biometric fingerprint locks, electronic keypads and mechanical dial combination locks.",
    "image": "/products/am-safe-biometric-fingerprint-lock-system.jpg"
  },
  {
    "id": "steel-shelf-rack",
    "name": "Steel Shelf & Storage Racks",
    "slug": "steel-shelf-rack",
    "description": "Boltless pallet shelving, mobile compactor racks and heavy-duty warehouse shelving.",
    "image": "/products/19-FOR-WEB-01.jpg"
  }
];

export const catalogProducts: Product[] = [
  {
    "id": "cash-safe-heavy-duty-with-fingerprint-locks-system",
    "name": "Cash Safe Heavy Duty with Fingerprint Locks System",
    "slug": "cash-safe-heavy-duty-with-fingerprint-locks-system",
    "categoryId": "floor-drop-safe",
    "image": "/products/35-FOR-WEB.jpg",
    "gallery": [
      "/products/35-FOR-WEB.jpg"
    ],
    "shortDescription": "Cash Safe Heavy Duty with Fingerprint Locks System is engineered for reliable protection in cash & floor drop safes applications.",
    "description": "Cash Safe Heavy Duty with Fingerprint Locks System is engineered for reliable protection in cash & floor drop safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 1,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Biometric fingerprint scanner with backup key override",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for cash & floor drop safes applications"
    ],
    "specifications": {
      "Category": "Cash & Floor Drop Safes",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-fire-proof-gun-safe-with-smart-fingerprint-lock-system",
    "name": "Heavy Duty Fire Proof Gun Safe with Smart Fingerprint Lock System",
    "slug": "heavy-duty-fire-proof-gun-safe-with-smart-fingerprint-lock-system",
    "categoryId": "electronic-lockers",
    "image": "/products/34-FOR-WEB-01.jpg",
    "gallery": [
      "/products/34-FOR-WEB-01.jpg",
      "/products/34-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Heavy Duty Fire Proof Gun Safe with Smart Fingerprint Lock System is engineered for reliable protection in electronic & biometric safes applications.",
    "description": "Heavy Duty Fire Proof Gun Safe with Smart Fingerprint Lock System is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 2,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Biometric fingerprint scanner with backup key override",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "double-door-safe-with-dual-options-model-am-122",
    "name": "Double Door Safe with Dual Options Model AM-122",
    "slug": "double-door-safe-with-dual-options-model-am-122",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/30-FOR-WEB-01.jpg",
    "gallery": [
      "/products/30-FOR-WEB-01.jpg",
      "/products/30-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Double Door Safe with Dual Options Model AM-122 is engineered for reliable protection in fireproof steel lockers applications.",
    "description": "Double Door Safe with Dual Options Model AM-122 is engineered for reliable protection in fireproof steel lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "Featured",
    "featured": true,
    "active": true,
    "sortOrder": 3,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Dual-control high-security locking system",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "AM-122",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "digital-safe-with-digital-locking-system",
    "name": "Digital Safe with Digital Locking System",
    "slug": "digital-safe-with-digital-locking-system",
    "categoryId": "electronic-lockers",
    "image": "/products/29-FOR-WEB-01.jpg",
    "gallery": [
      "/products/29-FOR-WEB-01.jpg",
      "/products/29-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Digital Safe with Digital Locking System is engineered for reliable protection in electronic & biometric safes applications.",
    "description": "Digital Safe with Digital Locking System is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 4,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "biometric-strong-safe-shf-135",
    "name": "Biometric Strong Safe SHF # 135",
    "slug": "biometric-strong-safe-shf-135",
    "categoryId": "electronic-lockers",
    "image": "/products/27-FOR-WEB-01.jpg",
    "gallery": [
      "/products/27-FOR-WEB-01.jpg",
      "/products/27-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Biometric Strong Safe SHF # 135 is engineered for reliable protection in electronic & biometric safes applications.",
    "description": "Biometric Strong Safe SHF # 135 is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "Biometric",
    "featured": true,
    "active": true,
    "sortOrder": 5,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Biometric fingerprint scanner with backup key override",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "SHF # 135",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "digital-steel-locker-hf-800",
    "name": "Digital Steel Locker HF 800",
    "slug": "digital-steel-locker-hf-800",
    "categoryId": "electronic-lockers",
    "image": "/products/26-FOR-WEB-01.jpg",
    "gallery": [
      "/products/26-FOR-WEB-01.jpg",
      "/products/26-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Digital Steel Locker HF 800 is engineered for reliable protection in electronic & biometric safes applications.",
    "description": "Digital Steel Locker HF 800 is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 6,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "HF 800",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "digital-steel-locker-with-dual-strong-security",
    "name": "Digital Steel Locker with Dual Strong Security",
    "slug": "digital-steel-locker-with-dual-strong-security",
    "categoryId": "electronic-lockers",
    "image": "/products/24-FOR-WEB-01.jpg",
    "gallery": [
      "/products/24-FOR-WEB-01.jpg",
      "/products/24-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Digital Steel Locker with Dual Strong Security is engineered for reliable protection in electronic & biometric safes applications.",
    "description": "Digital Steel Locker with Dual Strong Security is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 7,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Digital Keypad + Emergency Key",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "digital-safe-with-imported-touch-screen-panel-and-computerized-emergency-exit-key",
    "name": "Digital Safe with Imported Touch Screen Panel and Computerized Emergency Exit Key",
    "slug": "digital-safe-with-imported-touch-screen-panel-and-computerized-emergency-exit-key",
    "categoryId": "doors",
    "image": "/products/23-FOR-WEB-01.jpg",
    "gallery": [
      "/products/23-FOR-WEB-01.jpg"
    ],
    "shortDescription": "Digital Safe with Imported Touch Screen Panel and Computerized Emergency Exit Key is engineered for reliable protection in strong room & fire doors appl...",
    "description": "Digital Safe with Imported Touch Screen Panel and Computerized Emergency Exit Key is engineered for reliable protection in strong room & fire doors applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 8,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for strong room & fire doors applications"
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Locking System": "Digital Keypad + Emergency Key",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-cash-vault-with-smart-fingerprint-lock",
    "name": "Heavy Duty Cash Vault with Smart Fingerprint Lock",
    "slug": "heavy-duty-cash-vault-with-smart-fingerprint-lock",
    "categoryId": "bank-range",
    "image": "/products/22-FOR-WEB-03.jpg",
    "gallery": [
      "/products/22-FOR-WEB-03.jpg",
      "/products/22-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Heavy Duty Cash Vault with Smart Fingerprint Lock is engineered for reliable protection in heavy duty bank lockers applications.",
    "description": "Heavy Duty Cash Vault with Smart Fingerprint Lock is engineered for reliable protection in heavy duty bank lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "Bank Grade",
    "featured": true,
    "active": true,
    "sortOrder": 9,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Biometric fingerprint scanner with backup key override",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for heavy duty bank lockers applications"
    ],
    "specifications": {
      "Category": "Heavy Duty Bank Lockers",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-storage-shelve-rack",
    "name": "Steel Storage Shelve Rack",
    "slug": "steel-storage-shelve-rack",
    "categoryId": "steel-shelf-rack",
    "image": "/products/19-FOR-WEB-01.jpg",
    "gallery": [
      "/products/19-FOR-WEB-01.jpg"
    ],
    "shortDescription": "Steel Storage Shelve Rack is engineered for reliable protection in steel shelf & storage racks applications.",
    "description": "Steel Storage Shelve Rack is engineered for reliable protection in steel shelf & storage racks applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "Featured",
    "featured": true,
    "active": true,
    "sortOrder": 10,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "High-load adjustable industrial steel shelving",
      "Manufactured and quality-tested for steel shelf & storage racks applications"
    ],
    "specifications": {
      "Category": "Steel Shelf & Storage Racks",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "safe-deposit-bank-lockers",
    "name": "Safe Deposit Bank Lockers",
    "slug": "safe-deposit-bank-lockers",
    "categoryId": "bank-range",
    "image": "/products/10-FOR-WEB-02.jpg",
    "gallery": [
      "/products/10-FOR-WEB-02.jpg",
      "/products/10-FOR-WEB-01.jpg"
    ],
    "shortDescription": "Safe Deposit Bank Lockers is engineered for reliable protection in heavy duty bank lockers applications.",
    "description": "Safe Deposit Bank Lockers is engineered for reliable protection in heavy duty bank lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "Bank Grade",
    "featured": true,
    "active": true,
    "sortOrder": 11,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Individually numbered compartments with master-custodian control",
      "Manufactured and quality-tested for heavy duty bank lockers applications"
    ],
    "specifications": {
      "Category": "Heavy Duty Bank Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "digital-steel-locker",
    "name": "Digital Steel Locker",
    "slug": "digital-steel-locker",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/9-FOR-WEB-01.jpg",
    "gallery": [
      "/products/9-FOR-WEB-01.jpg",
      "/products/9-FOR-WEB-02.jpg",
      "/products/9-FOR-WEB-03.jpg",
      "/products/9-FOR-WEB-04.jpg"
    ],
    "shortDescription": "Digital Steel Locker is engineered for reliable protection in fireproof steel lockers applications.",
    "description": "Digital Steel Locker is engineered for reliable protection in fireproof steel lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 12,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "strong-safe-high-profile-digital-lock-with-emergency-key-lock-system-model-ss-024",
    "name": "Strong Safe High Profile Digital Lock with Emergency Key Lock System Model SS # 024",
    "slug": "strong-safe-high-profile-digital-lock-with-emergency-key-lock-system-model-ss-024",
    "categoryId": "electronic-lockers",
    "image": "/products/7-FOR-WEB-01.jpg",
    "gallery": [
      "/products/7-FOR-WEB-01.jpg",
      "/products/7-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Strong Safe High Profile Digital Lock with Emergency Key Lock System Model SS # 024 is engineered for reliable protection in electronic & biometric safe...",
    "description": "Strong Safe High Profile Digital Lock with Emergency Key Lock System Model SS # 024 is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 13,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "SS # 024",
      "Locking System": "Digital Keypad + Emergency Key",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "staff-locker-with-9-bins-have-each-cabinet",
    "name": "Staff Locker with 9 Bins Have Each Cabinet",
    "slug": "staff-locker-with-9-bins-have-each-cabinet",
    "categoryId": "office-range",
    "image": "/products/7-A-FOR-WEB-01.jpg",
    "gallery": [
      "/products/7-A-FOR-WEB-01.jpg",
      "/products/7-A-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Staff Locker with 9 Bins Have Each Cabinet is engineered for reliable protection in office cabinets & staff lockers applications.",
    "description": "Staff Locker with 9 Bins Have Each Cabinet is engineered for reliable protection in office cabinets & staff lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 14,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for office cabinets & staff lockers applications"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "strong-safe-with-key-model-ss-024",
    "name": "Strong Safe with Key Model SS # 024",
    "slug": "strong-safe-with-key-model-ss-024",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/6-FOR-WEB-01.jpg",
    "gallery": [
      "/products/6-FOR-WEB-01.jpg",
      "/products/6-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Strong Safe with Key Model SS # 024 is engineered for reliable protection in fireproof steel lockers applications.",
    "description": "Strong Safe with Key Model SS # 024 is engineered for reliable protection in fireproof steel lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 15,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "SS # 024",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "strong-safe-high-profile-digital-lock-with-emergency-key-system-model-ss-024",
    "name": "Strong Safe High Profile Digital Lock with Emergency Key System Model SS # 024",
    "slug": "strong-safe-high-profile-digital-lock-with-emergency-key-system-model-ss-024",
    "categoryId": "electronic-lockers",
    "image": "/products/5-FOR-WEB-01.jpg",
    "gallery": [
      "/products/5-FOR-WEB-01.jpg",
      "/products/5-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Strong Safe High Profile Digital Lock with Emergency Key System Model SS # 024 is engineered for reliable protection in electronic & biometric safes app...",
    "description": "Strong Safe High Profile Digital Lock with Emergency Key System Model SS # 024 is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 16,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "SS # 024",
      "Locking System": "Digital Keypad + Emergency Key",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "staff-lockers-with-12-bins-have-each-cabinet",
    "name": "Staff Lockers with 12 Bins Have Each Cabinet",
    "slug": "staff-lockers-with-12-bins-have-each-cabinet",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/05-A-FOR-WEB-01.jpg",
    "gallery": [
      "/products/05-A-FOR-WEB-01.jpg",
      "/products/07-FOR-WEB-01.jpg",
      "/products/07-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Staff Lockers with 12 Bins Have Each Cabinet is engineered for reliable protection in fireproof steel lockers applications.",
    "description": "Staff Lockers with 12 Bins Have Each Cabinet is engineered for reliable protection in fireproof steel lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 17,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-fireproof-file-cabinet",
    "name": "Heavy Duty Fireproof File Cabinet",
    "slug": "heavy-duty-fireproof-file-cabinet",
    "categoryId": "office-range",
    "image": "/products/04-A-FOR-WEB-01.jpg",
    "gallery": [
      "/products/04-A-FOR-WEB-01.jpg"
    ],
    "shortDescription": "Heavy Duty Fireproof File Cabinet is engineered for reliable protection in office cabinets & staff lockers applications.",
    "description": "Heavy Duty Fireproof File Cabinet is engineered for reliable protection in office cabinets & staff lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "Featured",
    "featured": true,
    "active": true,
    "sortOrder": 18,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for office cabinets & staff lockers applications"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "biometric-locker-model-sf-031",
    "name": "Biometric Locker Model SF # 031",
    "slug": "biometric-locker-model-sf-031",
    "categoryId": "electronic-lockers",
    "image": "/products/3-FOR-WEB-01.jpg",
    "gallery": [
      "/products/3-FOR-WEB-01.jpg",
      "/products/3-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Biometric Locker Model SF # 031 is engineered for reliable protection in electronic & biometric safes applications.",
    "description": "Biometric Locker Model SF # 031 is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 19,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Biometric fingerprint scanner with backup key override",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "SF # 031",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "emergency-exit-door",
    "name": "Emergency Exit Door",
    "slug": "emergency-exit-door",
    "categoryId": "doors",
    "image": "/products/03-A-FOR-WEB-01.jpg",
    "gallery": [
      "/products/03-A-FOR-WEB-01.jpg",
      "/products/03-A-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Emergency Exit Door is engineered for reliable protection in strong room & fire doors applications.",
    "description": "Emergency Exit Door is engineered for reliable protection in strong room & fire doors applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 20,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for strong room & fire doors applications"
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "high-profile-key-and-digital-lock-system-model-ss-032",
    "name": "High Profile Key and Digital Lock System Model SS # 032",
    "slug": "high-profile-key-and-digital-lock-system-model-ss-032",
    "categoryId": "electronic-lockers",
    "image": "/products/2-FOR-WEB-01.jpg",
    "gallery": [
      "/products/2-FOR-WEB-01.jpg",
      "/products/2-FOR-WEB-02.jpg"
    ],
    "shortDescription": "High Profile Key and Digital Lock System Model SS # 032 is engineered for reliable protection in electronic & biometric safes applications.",
    "description": "High Profile Key and Digital Lock System Model SS # 032 is engineered for reliable protection in electronic & biometric safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 21,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "SS # 032",
      "Locking System": "Digital Keypad + Emergency Key",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-resistance-steel-almirah",
    "name": "Fire Resistance Steel Almirah",
    "slug": "fire-resistance-steel-almirah",
    "categoryId": "office-range",
    "image": "/products/02-A-FOR-WEB-02.jpg",
    "gallery": [
      "/products/02-A-FOR-WEB-02.jpg"
    ],
    "shortDescription": "Fire Resistance Steel Almirah is engineered for reliable protection in office cabinets & staff lockers applications.",
    "description": "Fire Resistance Steel Almirah is engineered for reliable protection in office cabinets & staff lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 22,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for office cabinets & staff lockers applications"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-strong-safe-model-ak45",
    "name": "Heavy Duty Strong Safe Model AK#45",
    "slug": "heavy-duty-strong-safe-model-ak45",
    "categoryId": "floor-drop-safe",
    "image": "/products/1-FOR-WEB-02.jpg",
    "gallery": [
      "/products/1-FOR-WEB-02.jpg",
      "/products/1-FOR-WEB-01.jpg"
    ],
    "shortDescription": "Heavy Duty Strong Safe Model AK#45 is engineered for reliable protection in cash & floor drop safes applications.",
    "description": "Heavy Duty Strong Safe Model AK#45 is engineered for reliable protection in cash & floor drop safes applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 23,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for cash & floor drop safes applications"
    ],
    "specifications": {
      "Category": "Cash & Floor Drop Safes",
      "Model": "AK#45",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-strong-room-door-with-grill",
    "name": "Heavy Duty Strong Room Door with Grill",
    "slug": "heavy-duty-strong-room-door-with-grill",
    "categoryId": "doors",
    "image": "/products/01-A-FOR-WEB-07.jpg",
    "gallery": [
      "/products/01-A-FOR-WEB-07.jpg",
      "/products/01-A-FOR-WEB-02.jpg",
      "/products/01-A-FOR-WEB-05.jpg",
      "/products/01-A-FOR-WEB-06.jpg"
    ],
    "shortDescription": "Heavy Duty Strong Room Door with Grill is engineered for reliable protection in strong room & fire doors applications.",
    "description": "Heavy Duty Strong Room Door with Grill is engineered for reliable protection in strong room & fire doors applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 24,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for strong room & fire doors applications"
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "mpl-100",
    "name": "MPL 100 Premium Heavy-Duty Fireproof Locker with Advanced Fingerprint Technology",
    "slug": "mpl-100",
    "categoryId": "electronic-lockers",
    "image": "/products/am-vault-add-10-scaled.jpg",
    "gallery": [
      "/products/am-vault-add-10-scaled.jpg"
    ],
    "shortDescription": "Advanced Biometric Fingerprint Access Certified Fireproof Protection Heavy-Duty Vault Construction Premium Carpeted Shelving Secure Inner Drawers Dual B...",
    "description": "Experience the ultimate standard in industrial-grade security with the AM Safe & Works Premium Heavy-Duty Fireproof Locker . Engineered for environments that demand uncompromising protection, this high-end safe integrates advanced biometric fingerprint technology with superior fire-resistant materials. As seen in the sleek, minimalist corporate design of HS ADD # 10_2.jpg , the robust dark exterior opens to reveal a highly organized, cream-colored interior. Featuring premium carpeted shelves to prevent scratching and dual lockable inner drawers for sensitive document isolation, this locker guarantees that your most critical business assets, cash, and valuables remain completely secure and beautifully organized.\n\nDesigned with a premium, professional aesthetic, this heavy-duty biometric safe is ideal for high-stakes environments:\n\nWhen protecting high-value assets, you need a solution that leaves no room for error. We choose this AM Safe & Works model because it seamlessly integrates elite technological convenience with brute-force physical security. The advanced fingerprint scanner eliminates the risk of lost keys or forgotten passcodes, providing immediate access only to authorized personnel. Furthermore, the combination of fireproof engineering and the thoughtfully organized interior—complete with lockable privacy drawers—makes it an indispensable asset. Manufactured to the highest industrial security standards, this locker is a premium, long-term investment in your peace of mind.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 25,
    "features": [
      "Advanced Biometric Fingerprint Access",
      "Certified Fireproof Protection",
      "Heavy-Duty Vault Construction",
      "Premium Carpeted Shelving Secure Inner Drawers",
      "Dual Backup Security",
      "Advanced Biometric Fingerprint Access: Unlock your safe in under a second using cutting-edge, highly responsive fingerprint recognition technology for exclusive and rapid access.",
      "Certified Fireproof Protection: Built with specialized fire-retardant layers and heavy-duty steel to withstand extreme temperatures and protect vital documents from fire damage.",
      "Heavy-Duty Vault Construction: Features reinforced steel walls, anti-pry hinges, and solid motorized locking bolts to provide maximum resistance against forced entry."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "MPL 100",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "premium-digital-security-safe-with-dual-lock-system",
    "name": "Premium Digital Security Safe with Dual Lock System",
    "slug": "premium-digital-security-safe-with-dual-lock-system",
    "categoryId": "electronic-lockers",
    "image": "/products/am-vault-add-9-01-scaled.jpg",
    "gallery": [
      "/products/am-vault-add-9-01-scaled.jpg",
      "/products/am-vault-add-9-02-scaled.jpg"
    ],
    "shortDescription": "Dual-Lock Technology Heavy-Duty Construction Maximum Security Bolts Organized Interior Inner Lockable Compartment Elegant & Professional Design",
    "description": "Protect your most valuable items with the Premium Digital Security Safe by AM Safe & Works Designed for both home and office environments, this heavy-duty safe provides maximum protection for your cash, important documents, gold, and jewelry. Featuring an advanced dual-locking system that combines a digital keypad with a physical key, along with a solid steel body, it ensures your belongings are always secure and protected from unauthorized access.\n\nWhen it comes to security, peace of mind is everything. We choose this AM Safe & Works model because it offers a foolproof defense system. The combination of digital and manual locks means you never have to worry about being locked out due to dead batteries, while the heavy-duty locking bolts guarantee anti-theft protection. Furthermore, the smart interior layout—especially the extra locked compartment—makes it incredibly easy to organize your valuables exactly the way you want. It is a reliable, lifetime investment in your security.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 26,
    "features": [
      "Dual-Lock Technology",
      "Heavy-Duty Construction",
      "Maximum Security Bolts",
      "Organized Interior",
      "Inner Lockable Compartment",
      "Elegant & Professional Design",
      "Dual-Lock Technology: Equipped with a smart digital keypad and a physical key lock for double the security and emergency backup access.",
      "Heavy-Duty Construction: Built with thick, solid steel and reinforced walls to resist tampering and prying."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Digital Keypad + Emergency Key",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "premium-heavy-duty-gun-safe-tactical-firearm-vault",
    "name": "Premium Heavy-Duty Gun Safe & Tactical Firearm Vault",
    "slug": "premium-heavy-duty-gun-safe-tactical-firearm-vault",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-vault-add-8-scaled.jpg",
    "gallery": [
      "/products/am-vault-add-8-scaled.jpg"
    ],
    "shortDescription": "Heavy-Duty Construction Dual-Locking System High-Capacity Rifle Rack Door-Mounted Holsters Customizable Shelving Premium Aesthetic Floor Mountable",
    "description": "Keep your firearms, ammunition, and valuable tactical gear completely secure with this premium heavy-duty gun safe by AM Safe & Works Designed with a sleek, minimalist black exterior and a striking, high-end red interior, this vault offers both uncompromising security and a professional aesthetic. Built from top-grade steel and equipped with an advanced dual-locking system, it prevents unauthorized access while ensuring your weapons are always organized and ready when you need them. Whether you are a professional sports shooter, a collector, or looking for home defense security, this safe provides the ultimate peace of mind.\n\nThis heavy-duty safe is designed for straightforward, highly organized daily use. The interior layout allows you to separate your long guns from your handguns and ammunition, ensuring a clutter-free environment.\n\nWhen it comes to firearm storage, cutting corners is not an option. We choose this AM Safe & Works model because it perfectly balances impenetrable security with high-end corporate design . Unlike standard metal cabinets, this vault offers a specialized layout tailored specifically for tactical gear, meaning you never have to stack or cram your equipment. Backed by the trusted engineering quality of AM Safe & Works, it guarantees that your most dangerous and valuable items are locked behind industry-leading steel, all while serving as a visually impressive centerpiece in your office or secure room.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 27,
    "features": [
      "Heavy-Duty Construction",
      "Dual-Locking System",
      "High-Capacity Rifle Rack",
      "Door-Mounted Holsters",
      "Customizable Shelving",
      "Premium Aesthetic",
      "Floor Mountable",
      "Maximum Security Locking System: Features a robust 5-spoke vault handle paired with high-security dual locks and multi-point solid steel deadbolts."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "premium-digital-electronic-security-safe-sf-031",
    "name": "Premium Digital Electronic Security Safe SF 031",
    "slug": "premium-digital-electronic-security-safe-sf-031",
    "categoryId": "electronic-lockers",
    "image": "/products/am-vault-add-3-scaled.jpg",
    "gallery": [
      "/products/am-vault-add-3-scaled.jpg"
    ],
    "shortDescription": "Smart Digital Keypad: Quick, secure, and customizable PIN code access. Dual-Locking Mechanism: Combines an electronic keypad with a heavy-duty manual tu...",
    "description": "Protect your most valuable belongings with the AM Safe & Works Premium Digital Electronic Security Safe . , this compact yet highly secure locker is engineered to safeguard your cash, jewelry, luxury watches, and important documents from unauthorized access. Blending modern smart technology with a robust steel body, it offers a sleek white exterior that fits seamlessly into any modern home wardrobe, office cabinet, or retail shop.\n\nEquipped with an advanced dual-locking system—comprising a digital keypad and solid mechanical locking bolts—this safe provides absolute peace of mind for your daily security needs.\n\nThe AM Safe & Works Premium Digital Safe is designed for everyday simplicity and versatile placement:",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 28,
    "features": [
      "Smart Digital Keypad: Quick, secure, and customizable PIN code access.",
      "Dual-Locking Mechanism: Combines an electronic keypad with a heavy-duty manual turn knob.",
      "Solid Steel Bolts: Twin motorized locking bolts for maximum anti-pry protection.",
      "Organized Interior: Built-in dividing shelf to separate cash, jewelry, and documents.",
      "Premium Minimalist Finish: Elegant, scratch-resistant white coating that blends seamlessly into any space.",
      "Space-Saving Design: Compact footprint with maximized internal storage capacity.",
      "Emergency Access: Secure backup entry options for low batteries or forgotten codes.",
      "Dual-Layer Security: Features a responsive digital touch keypad combined with a heavy-duty manual turning knob for reinforced protection."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Model": "SF 031",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "premium-digital-security-locker",
    "name": "Premium Digital Security Locker",
    "slug": "premium-digital-security-locker",
    "categoryId": "electronic-lockers",
    "image": "/products/am-vault-add-2-scaled.jpg",
    "gallery": [
      "/products/am-vault-add-2-scaled.jpg"
    ],
    "shortDescription": "Digital LCD Keypad: Quick, programmable PIN access. Triple-Bolt Security: Three solid steel locking bolts for maximum defense. Heavy-Duty Construction:...",
    "description": "Ensure your most important valuables are fully protected with the AM Safe & Works Premium Digital Security Locker. This sleek, electronic strongbox combines high-end design with industrial-grade security. Built with a solid steel body and featuring a stylish stainless steel front panel, it seamlessly fits into any modern home or corporate office. The intuitive LCD digital keypad allows for quick, programmable access, while the heavy-duty locking bolts provide maximum defense against unauthorized entry. Keep your critical documents, cash, and jewelry completely secure with this highly durable and elegant safe.\n\nWhen it comes to safeguarding what matters most, security and reliability are everything. We choose this digital locker because it delivers industry-leading protection without sacrificing style. Manufactured by AM Safe & Works, it flawlessly blends heavy-duty metal craftsmanship with advanced electronic lock technology. Its premium, corporate aesthetic ensures it complements any modern setting, while its solid steel build gives you absolute peace of mind. It is a smart, durable, and highly dependable security solution designed for everyday confidence.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 29,
    "features": [
      "Digital LCD Keypad: Quick, programmable PIN access.",
      "Triple-Bolt Security: Three solid steel locking bolts for maximum defense.",
      "Heavy-Duty Construction: Anti-pry, solid steel body.",
      "Premium Finish: Sleek white exterior with a high-end stainless steel faceplate.",
      "Organized Storage: Built-in interior dividing shelf.",
      "Emergency Backup: Hidden keyhole with manual override keys included.",
      "Secure Installation: Pre-drilled holes for easy wall, floor, or cabinet mounting.",
      "Smart Digital Keypad: Features an easy-to-read LCD screen and a programmable electronic lock for quick, secure, and password-protected access."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "premium-heavy-duty-strong-safe-ak45",
    "name": "Premium Heavy Duty Strong Safe for Home & Office AK#45",
    "slug": "premium-heavy-duty-strong-safe-ak45",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-vault-add-1-scaled.jpg",
    "gallery": [
      "/products/am-vault-add-1-scaled.jpg"
    ],
    "shortDescription": "Heavy-Duty Build: Solid, tamper-resistant premium steel construction. Maximum Security Bolts: Thick, solid steel locking bolts along the door edge. Dual...",
    "description": "Keep your most valuable items completely secure with the Strong Safe by AM Safe & Works. Designed for both residential and commercial use, this heavy-duty security locker provides unbeatable protection for your cash, jewelry , and important documents. Built with solid, high-quality steel and a reliable key-lock system, this safe offers total peace of mind. Its sleek, corporate design features a modern silver faceplate, making it a professional addition to any room or office space.\n\nWhen it comes to protecting your hard-earned assets, you need a name you can trust. AM Safe & Works . is a trusted manufacturer of industrial and home security solutions. You should choose this Strong Safe because it combines heavy-duty industrial strength with an elegant, minimalist design. Unlike basic lockboxes, this safe offers a dual-layer security system with its inner lockable drawer, ensuring that even if the main door is open, your most critical valuables remain locked away safely. It is the perfect blend of premium aesthetics, long-lasting durability, and ultimate security .",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 30,
    "features": [
      "Heavy-Duty Build: Solid, tamper-resistant premium steel construction.",
      "Maximum Security Bolts: Thick, solid steel locking bolts along the door edge.",
      "Dual-Lock System: Features an independently locked inner top compartment.",
      "Organized Interior: Three dedicated shelving tiers for easy sorting.",
      "Scratch-Free Lining: Soft red velvet shelf lining to protect delicate valuables.",
      "Fail-Proof Access: Highly secure, manual key-operated lock.",
      "Corporate Aesthetic: Scratch-resistant dark grey finish with a premium silver faceplate.",
      "Versatile Storage: Perfectly sized for cash, A4 documents, jewelry, and passports."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "AK#45",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-credit-card-locker",
    "name": "Heavy Duty Credit Card Locker | Secure Corporate Safe HDL 903",
    "slug": "heavy-duty-credit-card-locker",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/credit-card-locker-scaled.jpg",
    "gallery": [
      "/products/credit-card-locker-scaled.jpg"
    ],
    "shortDescription": "Heavy Duty Construction Secure Credit Card Storage Customized Corporate Design Dimensions: H-60” x W-40” x D-20” Advanced Locking System Spacious Interi...",
    "description": "Discover the Heavy Duty Locker HDL 903 by AM Safe & Works — a specially customized high-security solution designed for corporate clients to safely store credit cards, sensitive documents, and valuable assets.\n\nEngineered to meet the demanding security needs of modern businesses, this customized credit card secure locker offers peace of mind with reliable protection against unauthorized access. Trust AM Safe & Works — Pakistan’s leading safe and locker manufacturer.\n\nShop the AM Safe & Works HDL 903 Heavy Duty Credit Card Locker today and upgrade your security infrastructure with a trusted name in engineering excellence.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 31,
    "features": [
      "Heavy Duty Construction",
      "Secure Credit Card Storage",
      "Customized Corporate Design",
      "Dimensions: H-60” x W-40” x D-20”",
      "Advanced Locking System",
      "Spacious Interior",
      "Double Door Design",
      "Ideal for Corporate Use"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "HDL 903",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-gun-safe",
    "name": "Heavy Duty Gun Safe with Smart Fingerprint Lock System",
    "slug": "heavy-duty-gun-safe",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/gun-safe-scaled.webp",
    "gallery": [
      "/products/gun-safe-scaled.webp"
    ],
    "shortDescription": "Dual-Access Security System Industrial-Grade Steel Build Pry-Resistant Vault Door Premium Chrome Hardware Durable Matte Finish Tall Profile Design",
    "description": "Secure your firearms and high-value assets with uncompromising confidence. Engineered by AM Safe & Works , this Heavy Duty Gun Safe combines industrial-grade steel construction with a sleek, minimalist exterior. Designed for both rapid access and maximum defense, it features a dual-layer security system integrating a highly responsive digital keypad with a mechanical key override.\n\nThe modern, dark powder-coated finish and polished chrome hardware ensure that this heavy duty gun safe not only provides elite protection but also blends seamlessly into any professional or residential environment.\n\nWhen it comes to firearm storage, there is no room for compromise. Choosing this AM Safe & Works means investing in peace of mind. Unlike standard storage cabinets, this unit is engineered specifically to resist tampering, prying, and unauthorized access. The combination of modern digital convenience and traditional mechanical reliability ensures you are never locked out of your own safe during critical moments. Backed by the trusted manufacturing standards of AM Safe & Works, it delivers commercial-grade security wrapped in a clean, premium design .",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 32,
    "features": [
      "Dual-Access Security System",
      "Industrial-Grade Steel Build",
      "Pry-Resistant Vault Door",
      "Premium Chrome Hardware",
      "Durable Matte Finish Tall Profile Design",
      "Advanced Digital Keypad: Programmable electronic lock for quick, secure, and personalized access.",
      "Fail-Safe Mechanical Override: Includes a concealed high-security keyhole for emergency backup access.",
      "Industrial-Grade Steel Build: Constructed from heavy-duty, drill-resistant steel to withstand physical attacks."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "mobile-racking-system-msr-001",
    "name": "Mobile Racking System & Mechanical Compactor Storage MSR-001",
    "slug": "mobile-racking-system-msr-001",
    "categoryId": "steel-shelf-rack",
    "image": "/products/mobile-racking-system-scaled.jpg",
    "gallery": [
      "/products/mobile-racking-system-scaled.jpg"
    ],
    "shortDescription": "High-Density Capacity Mechanical Hand-Cranks Central Locking System Adjustable Shelving Heavy-Duty Steel Build Powder-Coated Finish Integrated Indexing",
    "description": "Product Description Maximize your available floor space and streamline your organizational workflow with the Mechanical Compactor Storage & Mobile Racking System MSR-001 . Engineered for high-density storage, this premium mobile shelving unit eliminates the need for fixed aisles, allowing you to double your storage capacity in the exact same footprint. Featuring a smooth, track-guided mechanical crank system, it provides effortless access to heavy files, archives, and materials. With its clean, modern aesthetic and robust steel construction, the MSR-001 is the ultimate space-saving solution for modern corporate environments.\n\nThis mobile racking system is highly versatile and designed for heavy-duty organizational needs across various sectors:\n\n1. Unmatched Space Efficiency By compressing your storage footprint, the MSR-001 frees up valuable commercial floor space for extra workstations, equipment, or meeting areas, effectively lowering your real estate costs.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 33,
    "features": [
      "High-Density Capacity",
      "Mechanical Hand-Cranks",
      "Central Locking System",
      "Adjustable Shelving",
      "Heavy-Duty Steel Build",
      "Powder-Coated Finish",
      "Integrated Indexing",
      "High-Density Storage Capacity: Eliminates wasted aisle space to provide up to 50% more storage capacity compared to traditional static rack or shelving."
    ],
    "specifications": {
      "Category": "Steel Shelf & Storage Racks",
      "Model": "MSR-001",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-industrial-warehouse-rack",
    "name": "Heavy Duty Industrial Warehouse Racks – Boltless Pallet Shelving",
    "slug": "heavy-duty-industrial-warehouse-rack",
    "categoryId": "steel-shelf-rack",
    "image": "/products/am-safe-heavy-duty-steel-warehouse-rack-industrial-pallet-storage-shelf-warehouse-metal-racking-system-heavy-duty-1-boltless-shelving.webp",
    "gallery": [
      "/products/am-safe-heavy-duty-steel-warehouse-rack-industrial-pallet-storage-shelf-warehouse-metal-racking-system-heavy-duty-1-boltless-shelving.webp",
      "/products/am-safe-heavy-duty-steel-warehouse-rack-industrial-pallet-storage-shelf-warehouse-metal-racking-system-heavy-duty-2.webp"
    ],
    "shortDescription": "Our Heavy Duty Steel Warehouse Racks are built to make your industrial pallet storage more efficient and reliable. Made from high-quality steel, this du...",
    "description": "Heavy Duty Industrial Warehouse Racks – Our industrial pallet racks are built to last and designed to make the most of your warehouse space. Made from high-quality steel, this heavy-duty racking system can easily handle your toughest, most demanding storage needs.\n\nBuilt to Last (Robust Construction)\n\nOur heavy duty industrial warehouse racks are made from heavy-duty steel, so they are built to last and won't let you down. The strong frame easily holds heavy loads, making it perfect for warehouses handling all kinds of inventory.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 34,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "High-load adjustable industrial steel shelving",
      "Manufactured and quality-tested for steel shelf & storage racks applications"
    ],
    "specifications": {
      "Category": "Steel Shelf & Storage Racks",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "angle-rack-with-multi-shelf-shelving-for-multipurpose-usage",
    "name": "Angle Rack with Multi Shelf Shelving for Multipurpose Usage",
    "slug": "angle-rack-with-multi-shelf-shelving-for-multipurpose-usage",
    "categoryId": "steel-shelf-rack",
    "image": "/products/am-safe-angle-rack-with-multi-shelf-shelving-for-multipurpose-usage-2.jpg",
    "gallery": [
      "/products/am-safe-angle-rack-with-multi-shelf-shelving-for-multipurpose-usage-2.jpg",
      "/products/am-safe-angle-rack-with-multi-shelf-shelving-for-multipurpose-usage-3.webp",
      "/products/am-safe-angle-rack-with-multi-shelf-shelving-for-multipurpose-usage-1.jpg"
    ],
    "shortDescription": "Our Angle Rack with Multi-Shelf Shelving is the perfect way to clear the clutter and organize any space. Built for maximum strength and flexibility, thi...",
    "description": "Our heavy-duty angle rack provide the perfect multi-shelf shelving system to organize any space. Built for maximum durability and strength, these adjustable storage racks offer a flexible, space-saving solution for your home, office, retail shop, or warehouse. Whether you need to store heavy tools, retail inventory, or household supplies, this versatile steel shelving unit keeps your items secure and easy to access.\n\nIf you are tired of clutter and running out of floor space, an angle rack is the easiest way to get organized.\n\nHere is why these storage racks are a smart choice for your home, office, or business, explained simply:",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 35,
    "features": [
      "Sleek, Modern Look: With a clean and practical finish, this metal utility rack effortlessly blends into any room, improving both your space's organization and its overall style.",
      "Garage Rack for tools, car spare parts, and paint cans.",
      "Warehouse Unit for retail stock and inventory.",
      "Pantry Shelf for kitchen supplies and bulky grocery items.",
      "Office Organizer for heavy files, paperwork, and equipment."
    ],
    "specifications": {
      "Category": "Steel Shelf & Storage Racks",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "gondola-shelving-system-for-maximum-retail-efficiency",
    "name": "Gondola Shelving System for Maximum Retail Efficiency",
    "slug": "gondola-shelving-system-for-maximum-retail-efficiency",
    "categoryId": "steel-shelf-rack",
    "image": "/products/am-safe-gondola-shelving-system-for-maximum-retail-efficiency.jpg",
    "gallery": [
      "/products/am-safe-gondola-shelving-system-for-maximum-retail-efficiency.jpg"
    ],
    "shortDescription": "Gondola Shelving System for Maximum Retail Efficiency – From AM Safe & Works Gondola Shelving System, a revolution in retail display solutions designed to...",
    "description": "Gondola Shelving System from the house of AM Safe & Works is a revolution in retail display solutions designed to enhance the shopping experience for both retailers and customers. Crafted with precision and innovation, our Gondola Shelving offers a seamless blend of functionality, durability, and aesthetic appeal.\n\nOur gondola shelving system are built for ultimate versatility. They create the perfect platform to showcase any product, from groceries and clothing to electronics. This flexible retail display system adapts easily as your inventory changes.\n\nMade from high-quality, heavy-duty materials, our retail store shelves offer maximum durability and stability. You can display heavy items with complete confidence, knowing these sturdy store fixtures are built to last.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 36,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "High-load adjustable industrial steel shelving",
      "Manufactured and quality-tested for steel shelf & storage racks applications"
    ],
    "specifications": {
      "Category": "Steel Shelf & Storage Racks",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "supermarket-display-solutions",
    "name": "Supermarket Display Solutions – Supermarket Shelves, Gondola Shelving, and Display Racks",
    "slug": "supermarket-display-solutions",
    "categoryId": "steel-shelf-rack",
    "image": "/products/am-safe-supermarket-display-solutions-shelves-gondola-shelving-and-display-racks.jpg",
    "gallery": [
      "/products/am-safe-supermarket-display-solutions-shelves-gondola-shelving-and-display-racks.jpg"
    ],
    "shortDescription": "Supermarket Display Solutions – Supermarket Shelves, Gondola Shelving, and Display Racks AM Safe & Works Introducing premium Supermarket Shelving, also kno...",
    "description": "AM Safe & Works Introducing premium Supermarket display solutions like supermarket shelving, also known as Gondola Shelving, the perfect solution for organizing and displaying your merchandise in a stylish and efficient manner.\n\nOur shelving units, made of durable steel, are designed to withstand the demands of a bustling retail environment while retaining a sleek and modern appearance.\n\nInvest in our Supermarket Shelving to elevate the presentation of your products and create a shopping experience that leaves a lasting impression on your customers . With durability, versatility, and aesthetic appeal, our shelving units are the perfect choice for any retail setting &#8230;",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 37,
    "features": [
      "Convenient and Adjustable Featuring adjustable shelves, our supermarket shelving allows you to customize the layout to meet the specific requirements of your products."
    ],
    "specifications": {
      "Category": "Steel Shelf & Storage Racks",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-fireproof-safe-am-091",
    "name": "Heavy Duty Fireproof Safe with High Profile Dual Key Locks Model AM-091",
    "slug": "heavy-duty-fireproof-safe-am-091",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/heavy-duty-fireproof-safe-model-am-091-2.jpg",
    "gallery": [
      "/products/heavy-duty-fireproof-safe-model-am-091-2.jpg",
      "/products/heavy-duty-fireproof-safe-model-am-091-1.jpg"
    ],
    "shortDescription": "=> Heavy Duty => Fireproof Safe => High profile dual key safe locks => Size 36&#8243; H x 24&#8243;W x 24&#8243; D",
    "description": "Protect your most valuable assets with the ultimate in security and fire protection. The AM Safe & Works AM-091 is a professional-grade, heavy duty fireproof safe designed to withstand extreme conditions while providing a formidable barrier against unauthorized access. Whether for commercial use, banking, or high-end residential security, the AM-091 offers peace of mind through superior engineering.\n\nEngineers designed the AM-091 for high-frequency, daily use in environments where security and shared accountability are the top priorities. Because of its specific dual-key mechanism and fire-resistant build, clients typically apply it to the following regular uses:\n\nIn retail and commercial settings, this safe serves as the primary point for \"end-of-day\" cash drops.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 38,
    "features": [
      "Heavy Duty Construction: Built with industrial-grade steel and thick-gauge metal, this safe is designed to resist drilling, prying, and heavy impact.",
      "Spacious Interior: The internal layout is optimized for organized storage, capable of holding large ledgers, cash boxes, and legal documents with ease.",
      "Retail & Petrol Stations: Managers use the safe to store daily takings before bank deposits are made.",
      "Dual Accountability: Since it requires two keys, it ensures that a cashier and a manager (or two supervisors) must be present to open it, preventing internal shrinkage.",
      "Property Documents: Keeping original sale deeds, titles, and allotment letters.",
      "Legal Contracts: Storing active contracts, power of attorney documents, and stamped papers.",
      "Passports & IDs: A centralized spot for family or employee identification records.",
      "Gold & Jewelry Storage: Ideal for jewelry shops to move inventory from display cases to the safe every evening."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "AM-091",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "safe-deposit-locker",
    "name": "Safe Deposit Locker, Locker for Banks – Am Safe",
    "slug": "safe-deposit-locker",
    "categoryId": "bank-range",
    "image": "/products/am-safe-safe-deposit-locker-2.jpg",
    "gallery": [
      "/products/am-safe-safe-deposit-locker-2.jpg",
      "/products/am-safe-safe-deposit-locker-1.jpg"
    ],
    "shortDescription": "AM Safe & Works provides best high quality steel safe deposit locker specially used in Banks. We offer steel bank Lockers to ensure safety of your valuable...",
    "description": "AM Safe & Works provides best high quality steel safe deposit locker specially used in Banks . We offer steel bank Lockers to ensure safety of your valuable customers .",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 39,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Individually numbered compartments with master-custodian control",
      "Manufactured and quality-tested for heavy duty bank lockers applications"
    ],
    "specifications": {
      "Category": "Heavy Duty Bank Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-staff-locker-cabinet",
    "name": "Steel Staff Locker Cabinet",
    "slug": "steel-staff-locker-cabinet",
    "categoryId": "office-range",
    "image": "/products/am-safe-steel-staff-locker-cabinet-01.jpg",
    "gallery": [
      "/products/am-safe-steel-staff-locker-cabinet-01.jpg",
      "/products/am-safe-steel-shelf-locker-cabinet-02.jpg"
    ],
    "shortDescription": "Imported MS 1mm steel material with imported keys lock, hanger and fixed shelve, Paint Finished.",
    "description": "This premium Steel Staff Locker Cabinet is crafted from imported MS 1mm steel material, ensuring durability and strength for long-lasting use. The locker has a secure imported key lock system for added protection. Inside, it features a hanger and fixed shelf, providing convenient storage options for personal belongings, uniforms, or work equipment. The sleek, paint-finished surface gives it a modern and professional look, making it an ideal choice for offices, gyms, schools, or industrial environments. Designed for functionality and security, this locker cabinet offers an efficient storage solution for staff members. &#8230;",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 40,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for office cabinets & staff lockers applications"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "t9000-heavy-duty-burglary-safe",
    "name": "T9000 Heavy Duty Burglary Safe with Imported Smart Fingerprint Lock System",
    "slug": "t9000-heavy-duty-burglary-safe",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-burglary-safe-t9000-heavy-duty-with-imported-smart-fingerprint-lock-system-3.jpg",
    "gallery": [
      "/products/am-safe-burglary-safe-t9000-heavy-duty-with-imported-smart-fingerprint-lock-system-3.jpg",
      "/products/am-safe-burglary-safe-t9000-heavy-duty-with-imported-smart-fingerprint-lock-system-1.jpg",
      "/products/am-safe-burglary-safe-t9000-heavy-duty-with-imported-smart-fingerprint-lock-system-2.jpg"
    ],
    "shortDescription": "Heavy Duty Burglary Safe With High Profile Lock System. Model: T9000 Burglary Protection Solid Steel Plate Door Fire Protection Lifetime Warranty Agains...",
    "description": "Protect your most valuable assets with the ultimate fusion of brute-force security and modern biometric technology. The AM Safe & Works T9000 Heavy Duty Burglary Safe is engineered to withstand aggressive physical attacks while granting you instant, authorized access. Featuring a solid steel reinforced body and an imported high-precision smart fingerprint lock system, this vault offers elite protection for cash, legal documents, jewelry, and high-value corporate assets. Whether it is for a luxury residence, a corporate office, or a retail establishment, the T9000 provides unyielding peace of mind against modern security threats.\n\nWe engineer the T9000 for seamless daily operation, balancing elite security with effortless access.\n\nUncompromising Material Quality: Unlike lightweight retail lockers, AM Safe & Works use industrial-grade steel and advanced internal reinforcing barriers to exhaust and defeat burglars.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 41,
    "features": [
      "Heavy-Duty Solid Steel Construction: Built using thick, multi-layered solid steel plates on the door and frame to resist drilling, prying, and tool attacks.",
      "Dual-Authentication Mode: For maximum security, configure the safe to require both a smart fingerprint scan and a digital passcode, or a physical master key override.",
      "Integrated Alarm System: Built-in vibration and tamper sensors trigger a loud, localized alarm if the safe experiences violent shocks or repeated incorrect entry attempts.",
      "Luxury Residential Use: Fits perfectly inside walk-in closets, home offices, or private master bedrooms to secure luxury watches, jewelry collections, and deed documents .",
      "Retail & Cash Management: Provides a secure repository for daily cash drops, high-value inventory, and essential business licensing documents.",
      "State-of-the-Art Biometrics: The imported smart locking system completely eliminates the vulnerability of lost, stolen, or duplicated physical keys.",
      "Professional Anchoring Design: Built-in structural anchoring points ensure burglars cannot easily move or lift the safe from your premises."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "T9000",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-resistance-heavy-duty-double-door-high-profile-steel-almirah-with-dual-key-locks-system",
    "name": "Fire Resistance, Heavy Duty, Double Door, High Profile Steel Almirah with Dual Key Locks System",
    "slug": "fire-resistance-heavy-duty-double-door-high-profile-steel-almirah-with-dual-key-locks-system",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-heavy-duty-double-door-high-profile-steel-almirah-with-dual-key-locks-system-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-heavy-duty-double-door-high-profile-steel-almirah-with-dual-key-locks-system-1.jpg",
      "/products/am-safe-fireproof-heavy-duty-double-door-high-profile-steel-almirah-with-dual-key-locks-system-2.jpg"
    ],
    "shortDescription": "Fire Resistance, Heavy Duty, Double Door, High Profile Steel Almirah With Dual Key Locks System AM Safe & Works manufacture these steel almirah using high...",
    "description": "Fire Resistance, Heavy Duty, Double Door, High Profile Steel Almirah With Dual Key Locks System\n\nAM Safe & Works manufacture these steel almirah using high quality steel materials.\n\nThese products are designed efficiently and well known for its durability .",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 42,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Dual-control high-security locking system",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-cash-safe-with-dual-key-lock-banker-system",
    "name": "Fireproof Cash Safe with Dual Key Lock Banker System",
    "slug": "fireproof-cash-safe-with-dual-key-lock-banker-system",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-cash-safe-with-dual-key-lock-banker-system-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-cash-safe-with-dual-key-lock-banker-system-1.jpg",
      "/products/am-safe-fireproof-cash-safe-with-dual-key-lock-banker-system-2.jpg"
    ],
    "shortDescription": "Safe Size: H36&#8243; x W24&#8243; x D24&#8243; Dual Keys Lock Banker System One Inside Locker Two Drawers Adjustable Shelve Weight Approximately 240 KG",
    "description": "Fireproof Cash Safe With Dual Key Lock Banker System From The House Of AM Safe & Works (Secure Your Self With Us)",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 43,
    "features": [
      "Safe Size: H36&#8243; x W24&#8243; x D24&#8243;",
      "Dual Keys Lock",
      "Banker System",
      "One Inside Locker",
      "Two Drawers",
      "Adjustable Shelve",
      "Weight Approximately 240 KG"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-locker-with-dual-key-locks-model-am-112",
    "name": "Fireproof Locker with Dual Key Locks Model AM-112",
    "slug": "fireproof-locker-with-dual-key-locks-model-am-112",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-locker-fireproof-locker-with-dual-key-locks-model-am112-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-locker-fireproof-locker-with-dual-key-locks-model-am112-1.jpg",
      "/products/am-safe-fireproof-locker-fireproof-locker-with-dual-key-locks-model-am112-2.jpg"
    ],
    "shortDescription": "Fireproof Dual Keys Lock System Weight: Approximately 50Kg Bolt Fixing Option",
    "description": "Fireproof Locker With Dual Key Locks Model AM-112 From The House Of AM Safe & Works\n\nFireproof Dual Keys Lock System Weight Approximately 50Kg Bolt Fixing Option .",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 44,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Dual-control high-security locking system",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "AM-112",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "digital-locker-with-imported-lock-system",
    "name": "Digital Locker with Imported Lock System",
    "slug": "digital-locker-with-imported-lock-system",
    "categoryId": "electronic-lockers",
    "image": "/products/am-safe-digital-locker-with-imported-lock-system-1.jpg",
    "gallery": [
      "/products/am-safe-digital-locker-with-imported-lock-system-1.jpg",
      "/products/am-safe-digital-locker-with-imported-lock-system-2.jpg"
    ],
    "shortDescription": "Powerful Secure: Programmable digital keypad & key lock which support simple to lock and unlock by entering your security combination. Smart Capacity: S...",
    "description": "Digital Locker With Imported Lock System From The House Of AM Safe & Works",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 45,
    "features": [
      "Powerful Secure: Programmable digital keypad & key lock which support simple to lock and unlock by entering your security combination.",
      "Smart Capacity: Size: 17&#8243;H x 9&#8243;W x 15&#8243;D, that is perfect for protecting guns, documents, jewelry, etc. Great for home, office or business use.",
      "Sturdy material: Made of reinforced solid highly durable thick steel wall construction, which enhance the security.",
      "Set Up Easily: Multiple ways to open the digital locker with imported lock system."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "digital-locker-from-the-house-of-AM Safe-safe",
    "name": "Digital locker from the House of Am Safe",
    "slug": "digital-locker-from-the-house-of-AM Safe-safe",
    "categoryId": "electronic-lockers",
    "image": "/products/am-safe-digital-locker.jpg",
    "gallery": [
      "/products/am-safe-digital-locker.jpg"
    ],
    "shortDescription": "Friendly Digital safe Locker Easily Digital locking system We have different size of digital lockers. Also contact for bulk quantity and Customized.",
    "description": "Digital locker From The House Of AM Safe & Works\n\nWe have different size of digital lockers.\n\nAlso contact for bulk quantity and Customized.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 46,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Programmable digital keypad with emergency override access",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for electronic & biometric safes applications"
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-steel-cash-safe-model-am-080",
    "name": "Fireproof Steel Cash Safe Model AM-080",
    "slug": "fireproof-steel-cash-safe-model-am-080",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-steel-cash-safe-model-am080-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-steel-cash-safe-model-am080-1.jpg"
    ],
    "shortDescription": "Model # AM-080 Size 42&#8243; H x 24&#8243; W x 21&#8243; D",
    "description": "Fireproof Steel Cash Safe from AM Safe & Works (Model # AM-080)\n\nProtect your valuables with confidence using the Fireproof Steel Cash Safe from AM Safe & Works, model AM-080. Designed for exceptional security and durability, this premium safe is perfect for securing cash, important documents, and treasured items in both residential and commercial settings.\n\nThe AM Safe & Works Fireproof Steel Cash Safe (Model # AM-080) is a trusted investment for those who prioritize safety and durability, offering unparalleled protection for your most valuable possessions.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 47,
    "features": [
      "Fireproof Construction : Engineered to withstand extreme heat, this safe offers reliable fire protection to ensure your valuables remain intact during a fire emergency.",
      "User-Friendly Design : Easy-to-use locking mechanisms and a sleek, functional layout ensure hassle-free operation while delivering the highest level of security.",
      "Sophisticated Appearance : The safe’s clean and professional design complements any office or home environment, adding a touch of sophistication alongside reliable protection."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Model": "AM-080",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-exit-door-with-panic-bar-single-emergency-exit-door",
    "name": "Fire Exit Door with Panic Bar (Single) Emergency Exit Door",
    "slug": "fire-exit-door-with-panic-bar-single-emergency-exit-door",
    "categoryId": "doors",
    "image": "/products/am-vault-add-13-scaled.jpg",
    "gallery": [
      "/products/am-vault-add-13-scaled.jpg"
    ],
    "shortDescription": "AM Safe & Works provides customized solutions for safes and security equipment – Armoured series fire resistant safes and f ire e xit doors",
    "description": "Our single fire exit door with panic bar comprise of the following general features:\n\nOur fire exit door come with all the above features as standard.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 48,
    "features": [
      "Expandable frame to accommodate 830-890 x 2075mm, 880-940 x 2075mm, 980-1040 x 2075mm or 1100-1160 x 2075mm (approximately).",
      "Comes complete with frame, hinges and low threshold",
      "Comes supplied with a 2 point panic / crash bar as standard",
      "Panic hardware is all CE rated",
      "2mm frame, 1mm leaf with inbuilt steel strengthening",
      "50mm thick door leaf filled with fiber glass / mineral wool",
      "Reinforced panel for friction stay or door closer",
      "Easily removable threshold"
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Hardware": "Heavy-Duty Panic Push Bar",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "emergency-exit-door-double-door-panic-bars",
    "name": "Emergency Exit Door (Double Door) Panic Bars",
    "slug": "emergency-exit-door-double-door-panic-bars",
    "categoryId": "doors",
    "image": "/products/am-safe-emergency-exit-door-double-door-panic-bars-3.jpg",
    "gallery": [
      "/products/am-safe-emergency-exit-door-double-door-panic-bars-3.jpg",
      "/products/am-safe-emergency-exit-door-double-door-panic-bars-2.jpg",
      "/products/am-safe-emergency-exit-door-double-door-panic-bars-1.jpg"
    ],
    "shortDescription": "Emergency Exit Door and adjustable panic bars are available in our stock",
    "description": "Emergency Exit Door and adjustable panic bars are available in our stock. AM Safe & Works offer our high quality custom made emergency exit doors; introduced to bridge the gap between our single and double emergency exit doors.\n\nIdeal for larger openings and buildings with high occupancy, our steel double door emergency exit door are fully compliant to satisfy fire regulations and building control.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 49,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for strong room & fire doors applications"
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Hardware": "Heavy-Duty Panic Push Bar",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-cash-box",
    "name": "Steel Cash Box",
    "slug": "steel-cash-box",
    "categoryId": "bank-range",
    "image": "/products/am-safe-steel-cash-box.jpg",
    "gallery": [
      "/products/am-safe-steel-cash-box.jpg"
    ],
    "shortDescription": "AM Safe & Works provides steel cash box with money tray. Size: 15” x 12” x 9” Body: MS Sheet 20 gauge Door: MS Sheet 14 gauge Lock: Dual key Lock",
    "description": "Steel Cash Box Features: Secure Locking Mechanism : Equipped with a reliable key lock, ensuring that your cash and valuables are securely stored. Removable Tray : Includes a removable coin tray with multiple compartments for easy organization of coins, bills, and other small items. Portable Design : Lightweight and portable with a convenient carrying handle, allowing you to transport it easily wherever needed. Durable Build : Constructed from premium-grade steel , offering superior protection against tampering and damage. Versatile Use : Perfect for use at home, in offices , retail stores, events, or anywhere you need to manage and safeguard cash.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 50,
    "features": [
      "Secure Locking Mechanism : Equipped with a reliable key lock, ensuring that your cash and valuables are securely stored.",
      "Removable Tray : Includes a removable coin tray with multiple compartments for easy organization of coins, bills, and other small items.",
      "Portable Design : Lightweight and portable with a convenient carrying handle, allowing you to transport it easily wherever needed.",
      "Durable Build : Constructed from premium-grade steel , offering superior protection against tampering and damage.",
      "Versatile Use : Perfect for use at home, in offices , retail stores, events, or anywhere you need to manage and safeguard cash."
    ],
    "specifications": {
      "Category": "Heavy Duty Bank Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-fireproof-gun-safe-in-pakistan",
    "name": "Heavy Duty Fireproof Gun Safe in Pakistan",
    "slug": "heavy-duty-fireproof-gun-safe-in-pakistan",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-guns-safe-heavy-duty-fire-proof-1.jpg",
    "gallery": [
      "/products/am-safe-guns-safe-heavy-duty-fire-proof-1.jpg",
      "/products/am-safe-guns-safe-heavy-duty-fire-proof-2.jpg"
    ],
    "shortDescription": "Fireproof gun safe protects your weapons and other valuables combining all the security features of a safe. All steel construction door with a fire resi...",
    "description": "Fireproof gun safe protects your weapons and other valuables combining all the security features of a safe.\n\nAll steel construction door with a fire resistant material.\n\nSolid steel live locking bolts for added protection.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 51,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-resistance-digital-file-cabinet-4-d",
    "name": "Fire Resistance Digital File cabinet 4.D",
    "slug": "fire-resistance-digital-file-cabinet-4-d",
    "categoryId": "electronic-lockers",
    "image": "/products/am-safe-fire-resistance-digital-file-cabinet-4d-2.jpg",
    "gallery": [
      "/products/am-safe-fire-resistance-digital-file-cabinet-4d-2.jpg",
      "/products/am-safe-fire-resistance-digital-file-cabinet-4d-1.jpg"
    ],
    "shortDescription": "Our fire resistance file cabinet providing the high level of protection from fire, As the leading records protection provider, Our comprehensive line of...",
    "description": "Fire Resistance Digital File cabinet 4.D",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 52,
    "features": [
      "Our fire resistance file cabinet providing the high level of protection from fire.",
      "As the leading records protection provider.",
      "Our comprehensive line of fire rated file cabinets fits your specified requirements and budget.",
      "Making us the best choice for your personalized needs."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-resistance-3-d-file-cabinet-with-digital-lock-system",
    "name": "Fire Resistance 3.D File Cabinet with Digital Lock System",
    "slug": "fire-resistance-3-d-file-cabinet-with-digital-lock-system",
    "categoryId": "electronic-lockers",
    "image": "/products/am-safe-fire-resistance-3d-file-cabinet-with-digital-lock-system-1.jpg",
    "gallery": [
      "/products/am-safe-fire-resistance-3d-file-cabinet-with-digital-lock-system-1.jpg",
      "/products/am-safe-fire-resistance-3d-file-cabinet-with-digital-lock-system-2.jpg"
    ],
    "shortDescription": "Our fire resistance file cabinet providing the high level of protection from fire, As the leading records protection provider, Our comprehensive line of...",
    "description": "Fire Resistance 3.D File Cabinet With Digital Lock System",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 53,
    "features": [
      "Our fire resistance file cabinet providing the high level of protection from fire.",
      "As the leading records protection provider.",
      "Our comprehensive line of fire rated file cabinets fits your specified requirements and budget.",
      "Making us the best choice for your personalized needs."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-resistance-file-cabinet",
    "name": "Fire Resistance File Cabinet 2.D with Digital Lock System",
    "slug": "fire-resistance-file-cabinet",
    "categoryId": "electronic-lockers",
    "image": "/products/am-safe-fire-resistance-file-cabinet-2d-with-digital-system-1.jpg",
    "gallery": [
      "/products/am-safe-fire-resistance-file-cabinet-2d-with-digital-system-1.jpg",
      "/products/am-safe-fire-resistance-file-cabinet-2d-with-digital-system-2.jpg"
    ],
    "shortDescription": "Our fire resistance file cabinet providing the high level of protection from fire, As the leading records protection provider, Our comprehensive line of...",
    "description": "Fire Resistance File Cabinet 2.D With Digital Lock System",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 54,
    "features": [
      "Our fire resistance file cabinet providing the high level of protection from fire.",
      "As the leading records protection provider.",
      "Our comprehensive line of fire rated file cabinets fits your specified requirements and budget.",
      "Making us the best choice for your personalized needs."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-steel-almirah",
    "name": "Fireproof Steel Almirah",
    "slug": "fireproof-steel-almirah",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-steel-almirah-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-steel-almirah-1.jpg",
      "/products/am-safe-fireproof-steel-almirah-2.jpg"
    ],
    "shortDescription": "AM Safe & Works manufacture these Almirah’s using high quality materials. These products are designed efficiently and well known for its durability. These...",
    "description": "AM Safe & Works manufacture these fireproof steel almirah using high quality materials. These products are designed efficiently and well known for its durability . These products are available with us at a wide range of color, size and specifications applicable for spacing, fireproof , hard body and rust proof. Our Almirah’s are widely used for industrial, Specially Banking purposes. This product is tagged with moderate price range.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 55,
    "features": [
      "AM Safe & Works manufacture these fireproof steel almirah using high quality materials.",
      "These products are designed efficiently and well known for its durability .",
      "These products are available with us at a wide range of color, size and specifications applicable for spacing, fireproof , hard body and rust proof.",
      "Our Almirah’s are widely used for industrial, Specially Banking purposes. This product is tagged with moderate price range."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-storage-rack-4-shelves",
    "name": "Steel Storage Rack 4 Shelves",
    "slug": "steel-storage-rack-4-shelves",
    "categoryId": "steel-shelf-rack",
    "image": "/products/am-safe-steel-storage-rack-4-shelves.jpg",
    "gallery": [
      "/products/am-safe-steel-storage-rack-4-shelves.jpg"
    ],
    "shortDescription": "Custom Made Steel Storage Rack 4 Shelves Load per Layer 0-50 kg Height 5-7 Feet No. Of Shelves 4 Color Silver Material Steel Finishing Polished",
    "description": "Best quality custom made steel shelf rack with polished steel material. Specially made demand on customer. Steel storage rack 4 shelves.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 56,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "High-load adjustable industrial steel shelving",
      "Manufactured and quality-tested for steel shelf & storage racks applications"
    ],
    "specifications": {
      "Category": "Steel Shelf & Storage Racks",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "biometric-fingerprint-lock-system",
    "name": "Biometric Fingerprint Lock System",
    "slug": "biometric-fingerprint-lock-system",
    "categoryId": "safe-locks",
    "image": "/products/am-safe-biometric-fingerprint-lock-system.jpg",
    "gallery": [
      "/products/am-safe-biometric-fingerprint-lock-system.jpg"
    ],
    "shortDescription": "Fingerprint locks: it allow for the opening of a safe without remembering numbers. It's quick and easy, and very secure. Simply press start and when pro...",
    "description": "Fingerprint lock system: it allow for the opening of a safe without remembering numbers. It's quick and easy, and very secure.\n\nSimply press start and when prompted, place finger on reader and safe lock open.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 57,
    "features": [
      "Fingerprint locks: it allow for the opening of a safe without remembering numbers. It's quick and easy, and very secure.",
      "Simply press start and when prompted, place finger on reader and lock opens.",
      "Back up numeric code entered through the keypad is also available for secondary security measure."
    ],
    "specifications": {
      "Category": "Safe Locks & Access Systems",
      "Locking System": "Biometric Fingerprint + PIN",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "electronic-combination-safe-lock",
    "name": "Electronic Combination Safe Lock",
    "slug": "electronic-combination-safe-lock",
    "categoryId": "safe-locks",
    "image": "/products/am-safe-electronic-combination-safe-lock.jpg",
    "gallery": [
      "/products/am-safe-electronic-combination-safe-lock.jpg"
    ],
    "shortDescription": "Electric combination safe lock from AM Safe & Works. Removes the key Solves immediately No key management problems High number of potential combinations",
    "description": "Upgrade your security with the Electric Combination Safe Lock from AM Safe & Works. Designed for modern convenience, this innovative lock eliminates the need for traditional keys, ensuring you never worry about misplacement or key management issues again.\n\nThe AM Safe & Works Electric Combination Lock offers reliable security and seamless convenience in one compact solution, ideal for personal or professional use.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 58,
    "features": [
      "Removes the key",
      "Solves immediately",
      "No key management problems",
      "High number of potential combinations",
      "No Keys, No Hassles : Say goodbye to keys. This lock operates entirely on secure electric combination safe lock technology.",
      "Instant Access : Quickly unlock your safe with ease, solving access problems immediately.",
      "Enhanced Security : Boasts a high number of potential combinations, providing superior protection against unauthorized access.",
      "Streamlined Management : Simplifies your security routine by removing the complexities of key management."
    ],
    "specifications": {
      "Category": "Safe Locks & Access Systems",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "mechanical-combination-safe-lock",
    "name": "Mechanical Combination Safe Lock",
    "slug": "mechanical-combination-safe-lock",
    "categoryId": "safe-locks",
    "image": "/products/am-safe-mechanical-combination-safe-lock.jpg",
    "gallery": [
      "/products/am-safe-mechanical-combination-safe-lock.jpg"
    ],
    "shortDescription": "Mechanical combination safe lock from AM Safe & Works. Combination safe locks more secure then key lock Use without key Low Risk Low price",
    "description": "Mechanical combination safe lock from AM Safe & Works .",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 59,
    "features": [
      "Combination safe locks more secure then key lock",
      "Use without key",
      "Low Risk",
      "Low price"
    ],
    "specifications": {
      "Category": "Safe Locks & Access Systems",
      "Locking System": "Mechanical Dial Combination",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "emergency-fire-exit-door",
    "name": "Emergency Fire Exit Door",
    "slug": "emergency-fire-exit-door",
    "categoryId": "doors",
    "image": "/products/am-safe-emergency-fire-exit-door.jpg",
    "gallery": [
      "/products/am-safe-emergency-fire-exit-door.jpg"
    ],
    "shortDescription": "Emergency Fire Exit Door Open from inside without keys Open outwards Nationally recognized tested door",
    "description": "AM Safe & Works manufactured emergency exit / steel fire exit doors for fire safety and security . open from inside without keys, and also open outwards. Nationally recognized tested door.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 60,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Precision-fitted heavy-duty locking bolts",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for strong room & fire doors applications"
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-staff-locker",
    "name": "Steel Staff Locker",
    "slug": "steel-staff-locker",
    "categoryId": "office-range",
    "image": "/products/am-safe-steel-staff-locker-1.jpg",
    "gallery": [
      "/products/am-safe-steel-staff-locker-1.jpg",
      "/products/am-safe-steel-staff-locker-2.jpg"
    ],
    "shortDescription": "Our Steel Staff Locker is designed to provide secure and organized storage for office employees, school students, and gym users.",
    "description": "Our Steel Staff Locker is designed to provide secure and organized storage for office employees, school students, and gym users. Made from high-quality steel, it offers superior durability and protection for personal belongings. Each locker compartment has a strong locking system, ensuring privacy and security. The sleek design, with ample storage space, includes hangers and shelves for convenient storage of clothing, books, or other items. Ideal for professional settings, schools, and fitness centers, this locker is a perfect solution for modern, space-efficient storage needs.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 61,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for office cabinets & staff lockers applications"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "4-drawer-steel-file-cabinet-with-automatic-push-lock",
    "name": "Steel File Cabinet 4 Drawer with Automatic Push Lock System",
    "slug": "4-drawer-steel-file-cabinet-with-automatic-push-lock",
    "categoryId": "office-range",
    "image": "/products/am-safe-drawer-steel-file-cabnit-with-auto-push-lock-1.jpg",
    "gallery": [
      "/products/am-safe-drawer-steel-file-cabnit-with-auto-push-lock-1.jpg",
      "/products/am-safe-drawer-steel-file-cabnit-with-auto-push-lock-2.jpg"
    ],
    "shortDescription": "Size 56&#8243;H x 18&#8243;W x 24&#8243;D Free online delivery in Pakistan.",
    "description": "AM Safe & Works is dedicated to delivering high-quality, steel -made products like steel file cabinet that are tailored to meet the needs of every customer. Our steel file cabinet with 4 drawers features an innovative automatic push lock system, ensuring secure and convenient storage for your important files, documents, artwork, and other valuables.\n\nChoose AM Safe & Works for quality, security, and convenience in every product.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 62,
    "features": [
      "Design: Sleek and modern design that complements any office or home environment.",
      "Durability and Reliability: Constructed from robust steel, this filing cabinet is built to last, making it an excellent choice for both office and home use.",
      "Spacious Drawers: Each drawer is designed to offer ample space, allowing you to organize and access your items with ease.",
      "Secure Storage: The automatic push lock system ensures that your important files and valuables are securely stored."
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-jewellery-counter",
    "name": "Steel Jewellery Counter",
    "slug": "steel-jewellery-counter",
    "categoryId": "jewellery-lockers",
    "image": "/products/am-jcs-scaled.jpg",
    "gallery": [
      "/products/am-jcs-scaled.jpg"
    ],
    "shortDescription": "Steel Jaweller counter Safe Locker with Sliding Doors auto locks system. Size. 80&#8243; x 22&#8243; x 20&#8243; gauge 8mm Model AM-82",
    "description": "Steel jawellery counter safe locker with sliding doors auto locks system.\n\nSize. 80&#8243; x 22&#8243; x 20&#8243; gauge 8mm",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 63,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for jewellery safes & counters applications"
    ],
    "specifications": {
      "Category": "Jewellery Safes & Counters",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-proof-cash-safe",
    "name": "Fire Proof Cash Safe",
    "slug": "fire-proof-cash-safe",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-cash-safe-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-cash-safe-1.jpg",
      "/products/am-safe-fireproof-cash-safe-2.jpg"
    ],
    "shortDescription": "Fire Proof Cash Safe Size 36&#8243;x 24&#8243; x 24&#8243; With Dual Key Locks. Model. HS -067 (Free Delivery Any city in Pakistan)",
    "description": "Fire Proof Cash Safe by AM Safe & Works protects your cash, documents, and valuables.\n\nCrafted with state-of-the-art fire-resistant technology, this safe can withstand extreme temperatures, ensuring your assets remain secure during emergencies.\n\nIts robust construction, advanced locking mechanisms, and spacious interior make it ideal for both home and business use.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 64,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-cash-safe-with-digital-lock-system",
    "name": "Fireproof Cash Safe with Digital Lock System",
    "slug": "fireproof-cash-safe-with-digital-lock-system",
    "categoryId": "electronic-lockers",
    "image": "/products/am-safe-fireproof-cash-safe-with-digital-lock-system-2.jpg",
    "gallery": [
      "/products/am-safe-fireproof-cash-safe-with-digital-lock-system-2.jpg",
      "/products/am-safe-fireproof-cash-safe-with-digital-lock-system-1.jpg"
    ],
    "shortDescription": "Fire Proof Cash Safe With imported Digital Lock Size 30&#8243; H x 21&#8243; W x 21&#8243; D Best for Home and Office Free delivery on all cities of Pak...",
    "description": "The Fireproof Cash Safe With Digital Lock System is a robust and secure solution designed to protect your valuables from both fire damage and unauthorized access. Ideal for homes, offices, and businesses, this safe combines advanced fire resistance technology with modern digital security features.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 65,
    "features": [
      "Mounting Options : The safe comes with pre-drilled holes and mounting hardware, allowing you to securely anchor it to the floor or wall for added theft protection.",
      "Home : Protect your family’s cash, jewelry, passports, and important documents from fire and theft.",
      "Office : Secure sensitive financial records, cash reserves, and valuable assets.",
      "Retail : Ideal for securing daily cash deposits and valuable inventory."
    ],
    "specifications": {
      "Category": "Electronic & Biometric Safes",
      "Locking System": "Electronic Digital Keypad",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-resistant-filing-cabinets",
    "name": "Fire Resistant File Cabinet 4-D with Dual key Lock",
    "slug": "fire-resistant-filing-cabinets",
    "categoryId": "office-range",
    "image": "/products/am-safe-fire-resistant-file-cabinet-4d-dual-key-lock-1.jpg",
    "gallery": [
      "/products/am-safe-fire-resistant-file-cabinet-4d-dual-key-lock-1.jpg",
      "/products/am-safe-fire-resistant-file-cabinet-4d-dual-key-lock-2.jpg"
    ],
    "shortDescription": "Protecting Solution of your business fire and water resistant Maintain fire protection Holds letter size files front to back and legal files side to sid...",
    "description": "Fire Resistant File Cabinet 4-D With Dual key Lock\n\nAM Safe & Works provides 100% fire protection for all your important files. Ensure the utmost safety and security for your valuables with our Fire Resistant File Cabinet. Each drawer is designed with high-quality insulation, making it a separate, fireproof unit.\n\nThis feature ensures that in the event of a fire, the contents of each drawer remain protected and secure. The compact and perfect size of the drawers allows for easy integration into any workspace or home environment, providing a sleek and functional storage solution.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 66,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Dual-control high-security locking system",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for office cabinets & staff lockers applications"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-file-cabinet-4-d-with-auto-push-lock",
    "name": "Steel File Cabinet 4-D with Auto Push Lock",
    "slug": "steel-file-cabinet-4-d-with-auto-push-lock",
    "categoryId": "office-range",
    "image": "/products/am-safe-steel-file-cabinet-4d-with-auto-push-lock-3.jpg",
    "gallery": [
      "/products/am-safe-steel-file-cabinet-4d-with-auto-push-lock-3.jpg",
      "/products/am-safe-steel-file-cabinet-4d-with-auto-push-lock-1.jpg",
      "/products/am-safe-steel-file-cabinet-4d-with-auto-push-lock-2.jpg"
    ],
    "shortDescription": "Standard Steel File Cabinet 4-D With Auto Push Lock Model: AM-032. Size: 56&#8243;H x 20&#8243;W x 24&#8243;D Free Delivery in All Cities of Pakistan",
    "description": "Steel File Cabinet 4-D with Auto Push Lock – Ultimate Security & Organization\n\nKeep your important documents safe and organized with our Steel File Cabinet 4-D . This heavy-duty cabinet is perfect for home and office use, featuring four spacious drawers. The Auto Push Lock adds an extra layer of security, allowing for easy and secure locking with just a push. Built from high-quality steel, it's designed to last while providing a sleek, modern look.\n\n✅ Four large drawers for maximum storage ✅ Auto Push Lock for quick and secure locking ✅ Durable steel construction for long-lasting performance ✅ Smooth glide drawers for easy access",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 67,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for office cabinets & staff lockers applications"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-proof-cash-safe-gun-safe-dual-doors",
    "name": "Fire Proof Cash Safe / Gun Safe Dual Doors",
    "slug": "fire-proof-cash-safe-gun-safe-dual-doors",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-cash-safe-gun-safe-dual-doors-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-cash-safe-gun-safe-dual-doors-1.jpg",
      "/products/am-safe-fireproof-cash-safe-gun-safe-dual-doors-3.jpg",
      "/products/am-safe-fireproof-cash-safe-gun-safe-dual-doors-2.jpg"
    ],
    "shortDescription": "Size 72&#8243;H x 42&#8243; W x 24&#8243; D (Model AM-062) Delivery & Fitting Charges Free in All Over Pakistan",
    "description": "Fire Proof Cash Safe / Gun Safe Dual Doors is engineered for reliable protection in fireproof steel lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 68,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Dual-control high-security locking system",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-strong-room-door-with-folding-grill",
    "name": "Heavy Duty Strong Room Door with Folding Grill",
    "slug": "heavy-duty-strong-room-door-with-folding-grill",
    "categoryId": "doors",
    "image": "/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-1.jpg",
    "gallery": [
      "/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-1.jpg",
      "/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-2.jpg"
    ],
    "shortDescription": "Heavy Duty Strong Room Door With Folding Grill Door Fire Proof ,Cutting Proof , Bolt Proof, Anti Drill Proof Size 84&#8243;H x 48&#8243; W x 12&#8243; D...",
    "description": "Fireproof Strong Room Door can increasing the security measures this will prevent assets being stolen with ease by any intruders.\n\nHeavy Duty Strong Room Door With Folding Grill.\n\nFireproof ,Cutting Proof , Bolt Proof, Anti Drill Proof",
    "price": null,
    "badge": "Vault Door",
    "featured": true,
    "active": true,
    "sortOrder": 69,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for strong room & fire doors applications"
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-cash-safe-with-dual-key-locks",
    "name": "Fireproof Cash Safe with Dual Key Locks",
    "slug": "fireproof-cash-safe-with-dual-key-locks",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-cash-safe-with-dual-key-locks-2.jpg",
    "gallery": [
      "/products/am-safe-fireproof-cash-safe-with-dual-key-locks-2.jpg",
      "/products/am-safe-fireproof-cash-safe-with-dual-key-locks-1.jpg"
    ],
    "shortDescription": "Fireproof Cash Safe with Dual Key Locks Size 30&#8243;H x 21&#8243; W x 21&#8243; D Model AM-069 Delivery Charges Free in All Over Pakistan Best For Hom...",
    "description": "AM Safe & Works provides the best steel made product for their valuable customers. Fireproof Cash Safe with Dual Key Locks system.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 70,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Dual-control high-security locking system",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-safe-with-dual-key-locks",
    "name": "Fireproof Safe with Dual Key Locks",
    "slug": "fireproof-safe-with-dual-key-locks",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-safe-with-dual-key-locks-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-safe-with-dual-key-locks-1.jpg",
      "/products/am-safe-fireproof-safe-with-dual-key-locks-2.jpg",
      "/products/am-safe-fireproof-safe-with-dual-key-locks-3.jpg"
    ],
    "shortDescription": "Size 24&#8243;H x 18&#8243; W x 18&#8243; D Model AM-078 Delivery Charges Free in All Over Pakistan Best For Home And Office.",
    "description": "AM Safe & Works provides the secure way to protect your cash, jewelry, documents etc in your home, offices and banks. Get 100% pure steel made safe lockers. fireproof and waterproof secure safe locker with advance lock system&#8230;",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 71,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Dual-control high-security locking system",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-fireproof-cash-safe-with-dual-key-lock",
    "name": "Heavy Duty Fireproof Cash Safe with Dual key Lock",
    "slug": "heavy-duty-fireproof-cash-safe-with-dual-key-lock",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-heavy-duty-fireproof-cash-safe-with-dual-key-lock-3.jpg",
    "gallery": [
      "/products/am-safe-heavy-duty-fireproof-cash-safe-with-dual-key-lock-3.jpg",
      "/products/am-safe-heavy-duty-fireproof-cash-safe-with-dual-key-lock-2.jpg",
      "/products/am-safe-heavy-duty-fireproof-cash-safe-with-dual-key-lock-1.jpg"
    ],
    "shortDescription": "Heavy Duty fire Proof. Cash Safe with best Dual keys Locks Size 60&#8243;x 30&#8243; x 30&#8243; Model AM-025 Free Delivery charges any city of Pakistan",
    "description": "Heavy Duty Fireproof Cash Safe with Dual Key Lock\n\nEnsure the utmost protection for your valuables with the Heavy Duty Fireproof Cash Safe, built to withstand extreme conditions and safeguard your assets. This robust safe combines advanced fireproof technology with secure dual key lock access, providing maximum security for both personal and professional use.\n\nPerfect for homes, offices, and businesses, the Heavy Duty Fireproof Cash Safe with Dual Key Lock delivers peace of mind knowing your belongings are safeguarded against fire and theft.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 72,
    "features": [
      "Heavy Duty Construction : Crafted from reinforced steel, the safe features a rugged build, making it tamper-resistant and durable for long-term use.",
      "Spacious Interior : With ample storage space, it accommodates a variety of items, from cash and passports to deeds and valuable keepsakes.",
      "Sleek and Functional Design : The safe’s design balances heavy-duty security with usability, ensuring convenience while maintaining maximum protection."
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Dual High-Security Key Locks",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fire-proof-cash-safe-with-floor-bolt-fixing-option",
    "name": "Fire Proof Cash Safe with Floor Bolt Fixing Option",
    "slug": "fire-proof-cash-safe-with-floor-bolt-fixing-option",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-fireproof-cash-safe-with-floor-bolt-fixing-option-1.jpg",
    "gallery": [
      "/products/am-safe-fireproof-cash-safe-with-floor-bolt-fixing-option-1.jpg",
      "/products/am-safe-fireproof-cash-safe-with-floor-bolt-fixing-option-3.jpg",
      "/products/am-safe-fireproof-cash-safe-with-floor-bolt-fixing-option-2.jpg"
    ],
    "shortDescription": "Fire Proof Cash Safe Best Quality Dual Key Locks Size. 24&#8243; x 18&#8243; x 18&#8243; Floor bolt Fixing Option Best For Home and Office Model AM-088...",
    "description": "Fire Proof Cash Safe with Floor Bolt Fixing Option is engineered for reliable protection in fireproof steel lockers applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 73,
    "features": [
      "Fire-resistant insulated steel body construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fireproof-heavy-duty-strong-room-door-with-grill",
    "name": "Fireproof Heavy Duty Strong Room Door with Grill",
    "slug": "fireproof-heavy-duty-strong-room-door-with-grill",
    "categoryId": "doors",
    "image": "/products/am-safe-fireproof-heavy-duty-strong-room-door-with-grill-3.jpg",
    "gallery": [
      "/products/am-safe-fireproof-heavy-duty-strong-room-door-with-grill-3.jpg",
      "/products/am-safe-fireproof-heavy-duty-strong-room-door-with-grill-2.jpg",
      "/products/am-safe-fireproof-heavy-duty-strong-room-door-with-grill-1.jpg"
    ],
    "shortDescription": "Fireproof Heavy Duty Strong Room Door with Grill 84&#8243; Hx 48&#8243;x W x 12&#8243;D Available only on AM Safe & Works Engineering Pvt Ltd",
    "description": "Key Features of the Fireproof Heavy Duty Strong Room Door with Grill – AM Safe & Works:",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 74,
    "features": [
      "Fire Resistance: Constructed with fireproof materials to withstand extreme temperatures and protect contents during a fire.",
      "Heavy Duty Construction: Reinforced structure for exceptional strength and durability, ensuring long-lasting protection.",
      "Integrated Grill: Added grill layer for enhanced security, preventing unauthorized entry even if the primary door is compromised.",
      "High-Security Locking System: Advanced locking mechanisms to safeguard against forced entry and tampering.",
      "Compliance Standards: Designed to meet international security and fire safety regulations.",
      "Customizable Options: Available in various sizes and configurations to suit specific security needs.",
      "Durable Finish: Corrosion-resistant coating for longevity and performance in demanding environments."
    ],
    "specifications": {
      "Category": "Strong Room & Fire Doors",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Fire-Resistant Reinforced Heavy Gauge Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heavy-duty-double-door-cash-safe",
    "name": "Heavy Duty Double Door Cash Safe",
    "slug": "heavy-duty-double-door-cash-safe",
    "categoryId": "steel-locker-fire-proof",
    "image": "/products/am-safe-heavy-duty-double-door-cash-safe-2.jpg",
    "gallery": [
      "/products/am-safe-heavy-duty-double-door-cash-safe-2.jpg",
      "/products/am-safe-heavy-duty-double-door-cash-safe-1.jpg"
    ],
    "shortDescription": "Heavy Duty Double Door Cash Safe Model AM-021 Size 72&#8243; H x 48&#8243; W x 24&#8243;D ( Free Delivery For all Cities of Pakistan )",
    "description": "AM Safe & Works provides the best quality heavy duty double door Cash Safe which have best fit Size 72&#8243; H x 48&#8243; W x 24&#8243;D and we provide free delivery for all cities of Pakistan .",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 75,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Reinforced hinge assembly with folding security grill option",
      "Manufactured and quality-tested for fireproof steel lockers applications"
    ],
    "specifications": {
      "Category": "Fireproof Steel Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "jewellery-safe",
    "name": "Jewellery Safe",
    "slug": "jewellery-safe",
    "categoryId": "jewellery-lockers",
    "image": "/products/am-safe-jewellery-safe-1.jpg",
    "gallery": [
      "/products/am-safe-jewellery-safe-1.jpg",
      "/products/am-safe-jewellery-safe-2.jpg"
    ],
    "shortDescription": "Jewellery Safe is engineered for reliable protection in jewellery safes & counters applications.",
    "description": "Jewellery Safe is engineered for reliable protection in jewellery safes & counters applications. Built with heavy-gauge steel, precision locking hardware, and a durable powder-coated finish, each unit can be customized to your dimensions and security requirements.",
    "price": null,
    "badge": "Showroom",
    "featured": true,
    "active": true,
    "sortOrder": 76,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for jewellery safes & counters applications"
    ],
    "specifications": {
      "Category": "Jewellery Safes & Counters",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "bankers-safe-series",
    "name": "Bankers Safe Series by Am Safe",
    "slug": "bankers-safe-series",
    "categoryId": "bank-range",
    "image": "/products/am-safe-bank5-2.jpg",
    "gallery": [
      "/products/am-safe-bank5-2.jpg",
      "/products/am-safe-bank5-1.jpg",
      "/products/am-safe-bank5-4.jpg",
      "/products/am-safe-bank5-3.jpg"
    ],
    "shortDescription": "The Bankers Safe Series from AM Safe & Works provides an exceptional blend of security, durability, and innovation, designed to meet the stringen...",
    "description": "The Bankers Safe Series from AM Safe & Works provides an exceptional blend of security, durability, and innovation, designed to meet the stringent requirements of financial institutions and high-security environments. Built with the latest technology and highest quality materials, these safes ensure the utmost protection for valuable assets.\n\nAM Safe & Works has established itself as a leader in the security industry, renowned for its commitment to excellence and reliability. With decades of experience, the brand is synonymous with trust and quality. Each safe in the Bankers Safe Series reflects AM Safe & Works's dedication to superior craftsmanship and advanced security technology. Financial institutions and businesses worldwide rely on AM Safe & Works for their unparalleled protection needs, making it a name you can depend on.\n\nUnderstanding that every client has unique security requirements, AM Safe & Works offers tailored solutions to meet specific needs. Whether you require additional locking mechanisms, specialized compartments, or custom dimensions, the Bankers Safe Series can be customized to your exact specifications. This flexibility ensures that your safe is perfectly suited to your environment, providing optimal security and convenience.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 77,
    "features": [
      "Advanced Security Mechanisms : Equipped with state-of-the-art locking systems, including digital and biometric options, to provide multiple layers of security.",
      "Spacious Interior : Designed with a customizable interior to accommodate a variety of valuables, including cash, documents, jewelry, and more.",
      "Alarm Integration : Features built-in alarm systems that can be integrated with existing security infrastructure for enhanced monitoring and response.",
      "Financial Institutions : Ideal for banks and credit unions requiring secure storage for cash, important documents, and other high-value items.",
      "Commercial Use : Suitable for businesses that need to protect sensitive information, critical documents, and valuable assets.",
      "Residential Use : Provides peace of mind for homeowners looking to secure personal valuables and important documents."
    ],
    "specifications": {
      "Category": "Heavy Duty Bank Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "office-filing-cabinets-manufacturer-in-pakistan",
    "name": "Office Filing Cabinets Manufacturer in Pakistan",
    "slug": "office-filing-cabinets-manufacturer-in-pakistan",
    "categoryId": "office-range",
    "image": "/products/am-safe-fireproof-file-cabinet-for-office-2.jpg",
    "gallery": [
      "/products/am-safe-fireproof-file-cabinet-for-office-2.jpg",
      "/products/am-safe-fireproof-file-cabinet-for-office-1.jpg"
    ],
    "shortDescription": "Shop fireproof and waterproof office filing cabinets made from pure steel. Custom sizes and designs available to meet your office needs. Specially made...",
    "description": "Office Filing Cabinets For Office",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 78,
    "features": [
      "Fireproof & Waterproof",
      "Pure Steel Cabinet",
      "Custom Sizes",
      "Customized Design",
      "Specially made demand on customer"
    ],
    "specifications": {
      "Category": "Office Cabinets & Staff Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "steel-covered-locker-cabinet",
    "name": "Steel Covered Locker Cabinet",
    "slug": "steel-covered-locker-cabinet",
    "categoryId": "bank-range",
    "image": "/products/am-safe-steel-covered-locker-cabnit.jpg",
    "gallery": [
      "/products/am-safe-steel-covered-locker-cabnit.jpg"
    ],
    "shortDescription": "Banks & Offices : Secure storage for documents, files, cash. Factories & Workshops : Safe keeping of tools, spare parts, and equipment. Warehouses & Ret...",
    "description": "The Steel Covered Locker Cabinet is a robust, industrial-grade storage solution designed for maximum security and efficient organization. Manufactured with thick MS steel sheets and reinforced construction, it protects valuable tools, equipment, documents, personal belongings, and more from theft, damage, and unauthorized access.\n\nWith its spacious interior and customizable bin configuration, this cabinet keeps everything neatly arranged while offering reliable protection. The elegant hammer-finish enamel paint not only looks professional but also resists scratches and corrosion, ensuring your cabinet stays looking new for years.\n\nWhether you run a busy branch, manage inventory in a warehouse, or need secure staff lockers, this steel locker cabinet provides the perfect balance of durability, functionality, and value.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 79,
    "features": [
      "Banks & Offices : Secure storage for documents, files, cash.",
      "Factories & Workshops : Safe keeping of tools, spare parts, and equipment.",
      "Warehouses & Retail : Organized inventory and high-value goods storage.",
      "Schools & Colleges : Staff lockers and storage for lab supplies or equipment.",
      "Gyms & Fitness Centers : Secure lockers for members’ personal items.",
      "General Workplaces : Daily organization of valuables",
      "Heavy-Duty Steel Construction : Made from premium 5.5mm MS sheet for the outer body – built to withstand daily wear and tear.",
      "Advanced Security Locking System : Dual-control fourteen-lever brass lock with double key holes for enhanced protection."
    ],
    "specifications": {
      "Category": "Heavy Duty Bank Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "ss-card-box",
    "name": "SS Card Box",
    "slug": "ss-card-box",
    "categoryId": "bank-range",
    "image": "/products/am-safe-ss-card-box.jpg",
    "gallery": [
      "/products/am-safe-ss-card-box.jpg"
    ],
    "shortDescription": "Size: 30&#8243;x 22&#8243;x22&#8243; Inside Body & Drawers: MS Sheet 22 gauge Lining: 18 gauge Lining with bearing: 18 gauge Six drawers",
    "description": "SS Card Box is the perfect blend of style, security, and functionality for safeguarding your important cards and documents. Constructed from high-quality stainless steel, this card box offers exceptional durability and a sleek, modern design that fits seamlessly into any office or home environment.",
    "price": null,
    "badge": "",
    "featured": false,
    "active": true,
    "sortOrder": 80,
    "features": [
      "Heavy-gauge reinforced steel cabinet construction",
      "Precision-fitted heavy-duty locking bolts",
      "Organized interior compartments with durable powder coating",
      "Manufactured and quality-tested for heavy duty bank lockers applications"
    ],
    "specifications": {
      "Category": "Heavy Duty Bank Lockers",
      "Locking System": "Precision Key Lock Mechanism",
      "Construction": "Heavy-Gauge Reinforced Steel",
      "Finish": "Industrial Powder-Coated Finish",
      "Availability": "Custom Sizes & Configurations Available"
    },
    "createdAt": "2026-01-01T00:00:00.000Z",
    "updatedAt": "2026-01-01T00:00:00.000Z"
  }
];
