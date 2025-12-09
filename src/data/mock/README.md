# Mock Database Files

This directory contains JSON files that serve as a mock database for the Property Management System.

## Files Overview

### Core Data Files

1. **`properties.json`** (20 records)
   - All property listings (both for rent and for sale)
   - Includes apartments, houses, villas, penthouses, studios, condos, and townhouses
   - Mix of occupied, vacant, and maintenance statuses

2. **`tenants.json`** (10 records)
   - Tenant information with contact details
   - Some tenants have active leases, others are looking for properties
   - Includes employment and emergency contact information

3. **`leases.json`** (10 records)
   - Lease agreements linking properties to tenants
   - Mix of active, expired, terminated, and pending leases
   - Includes lease terms, payment schedules, and status

4. **`maintenanceRequests.json`** (10 records)
   - Maintenance and repair requests
   - Various categories: plumbing, HVAC, electrical, appliances, etc.
   - Different priority levels and statuses

5. **`payments.json`** (35 records)
   - Payment transactions linked to leases
   - Mix of paid, pending, and overdue payments
   - Historical payment data for active leases

### Supporting Data Files

6. **`propertyManagers.json`** (3 records)
   - Property manager information
   - Links to properties they manage

7. **`vendors.json`** (9 records)
   - Vendor/contractor information for maintenance
   - Different service types and ratings

## Data Relationships

### Property → Lease → Tenant
- `prop-001` → `lease-001` → `tenant-001`
- `prop-005` → `lease-002` → `tenant-002`
- `prop-008` → `lease-003` → `tenant-003`
- `prop-013` → `lease-004` → `tenant-004`
- `prop-018` → `lease-005` → `tenant-005`
- `prop-020` → `lease-006` → `tenant-006`

### Lease → Payments
- Each active lease has multiple payment records
- Payments are linked via `leaseId`, `tenantId`, and `propertyId`

### Property → Maintenance Requests
- Maintenance requests are linked to properties
- Some requests are from tenants, others are property manager initiated

## Usage

### Import in TypeScript/JavaScript

```typescript
import properties from './mock/properties.json';
import tenants from './mock/tenants.json';
import leases from './mock/leases.json';
import maintenanceRequests from './mock/maintenanceRequests.json';
import payments from './mock/payments.json';
import propertyManagers from './mock/propertyManagers.json';
import vendors from './mock/vendors.json';
```

### Example Queries

```typescript
// Find all rental properties
const rentals = properties.filter(p => p.listingType === 'rent');

// Find properties in New York
const nyProperties = properties.filter(p => p.address.city === 'New York');

// Find active leases
const activeLeases = leases.filter(l => l.status === 'active');

// Find overdue payments
const overdue = payments.filter(p => 
  p.status === 'pending' && new Date(p.dueDate) < new Date()
);

// Find maintenance requests by property
const propertyMaintenance = maintenanceRequests.filter(
  m => m.propertyId === 'prop-001'
);
```

## Data Statistics

- **Properties**: 20 total
  - 12 for rent, 8 for sale
  - 6 occupied, 12 vacant, 2 maintenance
  
- **Tenants**: 10 total
  - 6 with active leases
  - 4 looking for properties
  
- **Leases**: 10 total
  - 6 active
  - 2 expired
  - 1 terminated
  - 1 pending
  
- **Maintenance Requests**: 10 total
  - 3 complete
  - 3 in progress
  - 4 new
  
- **Payments**: 35 total
  - 32 paid
  - 3 pending

## Notes

- All dates are in ISO format (YYYY-MM-DD)
- All timestamps are in ISO 8601 format
- IDs follow a pattern: `{entity}-{number}` (e.g., `prop-001`, `tenant-001`)
- Relationships are maintained via ID references
- Image URLs use Unsplash placeholder images
- All monetary values are in USD

