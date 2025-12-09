# Database Schema Definition
## Property Management System

This document defines the complete database schema for the Property Management System, including all tables, fields, relationships, and constraints.

---

## Table: Properties

**Purpose**: Store all property listings (both for rent and for sale)

### Fields

| Field Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| `id` | string (UUID) | Yes | Unique identifier | `"prop-001"` |
| `title` | string | Yes | Property title/name | `"Modern 2BR Apartment"` |
| `address.street` | string | Yes | Street address | `"123 Main St"` |
| `address.city` | string | Yes | City | `"New York"` |
| `address.state` | string | Yes | State/Province | `"NY"` |
| `address.zipCode` | string | Yes | ZIP/Postal code | `"10001"` |
| `address.country` | string | Yes | Country | `"USA"` |
| `address.coordinates.lat` | number | No | Latitude | `40.7128` |
| `address.coordinates.lng` | number | No | Longitude | `-74.0060` |
| `type` | enum | Yes | Property type | `"apartment"`, `"house"`, `"villa"`, `"penthouse"`, `"studio"` |
| `listingType` | enum | Yes | Buy or Rent | `"buy"` or `"rent"` |
| `size` | number | Yes | Size in square meters | `105` |
| `bedrooms` | number | Yes | Number of bedrooms | `2` |
| `bathrooms` | number | Yes | Number of bathrooms | `1.5` |
| `parkingSpaces` | number | No | Number of parking spaces | `1` |
| `rentPrice` | number | Conditional* | Monthly rent (rental only) | `3800` |
| `purchasePrice` | number | Conditional* | Purchase price (sale only) | `450000` |
| `securityDeposit` | number | No | Security deposit amount | `7600` |
| `monthlyMaintenanceFee` | number | No | Monthly maintenance fee | `200` |
| `status` | enum | Yes | Availability status | `"vacant"`, `"occupied"`, `"maintenance"`, `"pending"` |
| `availableFrom` | date | No | Available from date | `"2024-01-01"` |
| `availableTo` | date | No | Available until date | `"2024-12-31"` |
| `imageUrls` | string[] | Yes | Array of image URLs | `["url1", "url2"]` |
| `featuredImageUrl` | string | No | Primary image URL | `"url1"` |
| `features` | string[] | Yes | Property features | `["Air Conditioning", "Balcony"]` |
| `amenities` | string[] | Yes | Building amenities | `["Gym", "Pool", "Parking"]` |
| `description` | string | Yes | Full description | `"Beautiful apartment..."` |
| `yearBuilt` | number | No | Year built | `2020` |
| `floorNumber` | number | No | Floor number (apartments) | `5` |
| `totalFloors` | number | No | Total floors in building | `20` |
| `furnished` | boolean | No | Is furnished | `true` |
| `petFriendly` | boolean | No | Pet policy | `false` |
| `propertyManagerId` | string | Yes | FK to PropertyManager | `"pm-001"` |
| `createdAt` | date | Yes | Creation timestamp | `"2024-01-01T00:00:00Z"` |
| `updatedAt` | date | Yes | Last update timestamp | `"2024-01-15T00:00:00Z"` |
| `isFeatured` | boolean | No | Featured listing | `true` |
| `views` | number | No | View count | `150` |

*Conditional: `rentPrice` required if `listingType === "rent"`, `purchasePrice` required if `listingType === "buy"`

### Relationships
- **One-to-Many** with `Leases` (one property can have multiple leases over time)
- **One-to-Many** with `MaintenanceRequests` (one property can have many maintenance requests)
- **Many-to-One** with `PropertyManager` (many properties managed by one manager)

### Indexes
- `id` (Primary Key)
- `propertyManagerId` (Foreign Key)
- `listingType` (for filtering)
- `type` (for filtering)
- `status` (for filtering)
- `address.city` (for location search)
- `createdAt` (for sorting)

---

## Table: Tenants

**Purpose**: Store tenant/renter information

### Fields

| Field Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| `id` | string (UUID) | Yes | Unique identifier | `"tenant-001"` |
| `name.firstName` | string | Yes | First name | `"John"` |
| `name.lastName` | string | Yes | Last name | `"Doe"` |
| `name.fullName` | string | No | Computed full name | `"John Doe"` |
| `contactInfo.email` | string | Yes | Email address | `"john@example.com"` |
| `contactInfo.phone` | string | Yes | Primary phone | `"+1-555-0123"` |
| `contactInfo.alternatePhone` | string | No | Alternate phone | `"+1-555-0124"` |
| `address.street` | string | No | Street address | `"456 Oak Ave"` |
| `address.city` | string | No | City | `"New York"` |
| `address.state` | string | No | State | `"NY"` |
| `address.zipCode` | string | No | ZIP code | `"10002"` |
| `currentPropertyId` | string | No | FK to Properties | `"prop-001"` |
| `leaseStartDate` | date | No | Current lease start | `"2024-01-01"` |
| `leaseEndDate` | date | No | Current lease end | `"2024-12-31"` |
| `paymentHistory` | Payment[] | Yes | Array of payment records | `[]` |
| `totalPaid` | number | No | Total amount paid | `45600` |
| `outstandingBalance` | number | No | Outstanding balance | `0` |
| `emergencyContact.name` | string | No | Emergency contact name | `"Jane Doe"` |
| `emergencyContact.relationship` | string | No | Relationship | `"Spouse"` |
| `emergencyContact.phone` | string | No | Emergency phone | `"+1-555-0125"` |
| `employmentInfo.employer` | string | No | Employer name | `"Tech Corp"` |
| `employmentInfo.position` | string | No | Job position | `"Software Engineer"` |
| `employmentInfo.monthlyIncome` | number | No | Monthly income | `8000` |
| `createdAt` | date | Yes | Creation timestamp | `"2024-01-01T00:00:00Z"` |
| `updatedAt` | date | Yes | Last update timestamp | `"2024-01-15T00:00:00Z"` |
| `notes` | string | No | Internal notes | `"Preferred contact method: email"` |

### Relationships
- **Many-to-One** with `Properties` (via `currentPropertyId`)
- **One-to-Many** with `Leases` (one tenant can have multiple leases)
- **One-to-Many** with `MaintenanceRequests` (one tenant can submit many requests)
- **One-to-Many** with `Payments` (one tenant makes many payments)

### Indexes
- `id` (Primary Key)
- `currentPropertyId` (Foreign Key)
- `contactInfo.email` (for lookup)
- `contactInfo.phone` (for lookup)

---

## Table: Leases

**Purpose**: Store lease agreements between properties and tenants

### Fields

| Field Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| `id` | string (UUID) | Yes | Unique identifier | `"lease-001"` |
| `propertyId` | string | Yes | FK to Properties | `"prop-001"` |
| `tenantId` | string | Yes | FK to Tenants | `"tenant-001"` |
| `monthlyRent` | number | Yes | Monthly rent amount | `3800` |
| `securityDeposit` | number | Yes | Security deposit | `7600` |
| `leaseStartDate` | date | Yes | Lease start date | `"2024-01-01"` |
| `leaseEndDate` | date | Yes | Lease end date | `"2024-12-31"` |
| `renewalDate` | date | No | Renewal date | `"2024-11-01"` |
| `dueDate` | number | Yes | Day of month (1-31) | `1` |
| `lateFee` | number | No | Late fee amount | `50` |
| `gracePeriodDays` | number | No | Grace period in days | `5` |
| `status` | enum | Yes | Lease status | `"active"`, `"expired"`, `"terminated"`, `"pending"` |
| `terms` | string | No | Additional terms | `"No smoking allowed"` |
| `petPolicy` | string | No | Pet policy | `"Small pets allowed with deposit"` |
| `parkingIncluded` | boolean | No | Parking included | `true` |
| `totalPaid` | number | Yes | Total amount paid | `45600` |
| `outstandingBalance` | number | Yes | Outstanding balance | `0` |
| `lastPaymentDate` | date | No | Last payment date | `"2024-01-15"` |
| `createdAt` | date | Yes | Creation timestamp | `"2024-01-01T00:00:00Z"` |
| `updatedAt` | date | Yes | Last update timestamp | `"2024-01-15T00:00:00Z"` |
| `signedDate` | date | No | Lease signed date | `"2023-12-15"` |
| `terminationDate` | date | No | Termination date | `null` |
| `terminationReason` | string | No | Reason for termination | `"Tenant moved out"` |

### Relationships
- **Many-to-One** with `Properties` (via `propertyId`)
- **Many-to-One** with `Tenants` (via `tenantId`)
- **One-to-Many** with `Payments` (one lease has many payments)

### Indexes
- `id` (Primary Key)
- `propertyId` (Foreign Key)
- `tenantId` (Foreign Key)
- `status` (for filtering active leases)
- `leaseEndDate` (for finding expiring leases)

---

## Table: MaintenanceRequests

**Purpose**: Track maintenance and repair requests

### Fields

| Field Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| `id` | string (UUID) | Yes | Unique identifier | `"maint-001"` |
| `propertyId` | string | Yes | FK to Properties | `"prop-001"` |
| `tenantId` | string | No | FK to Tenants | `"tenant-001"` |
| `title` | string | Yes | Request title | `"Leaky Faucet in Kitchen"` |
| `description` | string | Yes | Detailed description | `"Kitchen faucet has been leaking..."` |
| `category` | enum | Yes | Request category | `"plumbing"`, `"electrical"`, `"hvac"`, etc. |
| `priority` | enum | Yes | Priority level | `"low"`, `"medium"`, `"high"`, `"urgent"` |
| `status` | enum | Yes | Request status | `"new"`, `"in_progress"`, `"complete"`, `"cancelled"` |
| `dateSubmitted` | date | Yes | Submission date | `"2024-01-10"` |
| `dateCompleted` | date | No | Completion date | `"2024-01-12"` |
| `estimatedCompletionDate` | date | No | Estimated completion | `"2024-01-15"` |
| `vendorId` | string | No | FK to Vendors | `"vendor-001"` |
| `vendorName` | string | No | Vendor name | `"ABC Plumbing"` |
| `vendorContact` | string | No | Vendor contact | `"+1-555-0200"` |
| `estimatedCost` | number | No | Estimated cost | `150` |
| `actualCost` | number | No | Actual cost | `145` |
| `images` | string[] | No | Issue photos | `["url1", "url2"]` |
| `tenantNotes` | string | No | Tenant notes | `"Happens mostly in the morning"` |
| `managerNotes` | string | No | Manager notes | `"Contacted vendor, scheduled for Tuesday"` |
| `resolutionNotes` | string | No | Resolution details | `"Replaced washer, issue resolved"` |
| `createdAt` | date | Yes | Creation timestamp | `"2024-01-10T00:00:00Z"` |
| `updatedAt` | date | Yes | Last update timestamp | `"2024-01-12T00:00:00Z"` |

### Relationships
- **Many-to-One** with `Properties` (via `propertyId`)
- **Many-to-One** with `Tenants` (via `tenantId`, optional)
- **Many-to-One** with `Vendors` (via `vendorId`, optional)

### Indexes
- `id` (Primary Key)
- `propertyId` (Foreign Key)
- `tenantId` (Foreign Key)
- `status` (for filtering)
- `priority` (for sorting)
- `dateSubmitted` (for sorting)

---

## Table: Payments

**Purpose**: Track individual payment transactions

### Fields

| Field Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| `id` | string (UUID) | Yes | Unique identifier | `"pay-001"` |
| `leaseId` | string | Yes | FK to Leases | `"lease-001"` |
| `tenantId` | string | Yes | FK to Tenants | `"tenant-001"` |
| `propertyId` | string | Yes | FK to Properties | `"prop-001"` |
| `amount` | number | Yes | Payment amount | `3800` |
| `dueDate` | date | Yes | Due date | `"2024-01-01"` |
| `paidDate` | date | No | Actual payment date | `"2024-01-02"` |
| `status` | enum | Yes | Payment status | `"paid"`, `"pending"`, `"overdue"`, `"partial"` |
| `paymentMethod` | enum | No | Payment method | `"bank_transfer"`, `"check"`, etc. |
| `transactionId` | string | No | Transaction ID | `"TXN-123456"` |
| `checkNumber` | string | No | Check number | `"1234"` |
| `periodStart` | date | Yes | Period start date | `"2024-01-01"` |
| `periodEnd` | date | Yes | Period end date | `"2024-01-31"` |
| `lateFee` | number | No | Late fee charged | `50` |
| `otherCharges` | number | No | Other charges | `0` |
| `notes` | string | No | Payment notes | `"Paid via bank transfer"` |
| `createdAt` | date | Yes | Creation timestamp | `"2024-01-01T00:00:00Z"` |
| `updatedAt` | date | Yes | Last update timestamp | `"2024-01-02T00:00:00Z"` |

### Relationships
- **Many-to-One** with `Leases` (via `leaseId`)
- **Many-to-One** with `Tenants` (via `tenantId`)
- **Many-to-One** with `Properties` (via `propertyId`)

### Indexes
- `id` (Primary Key)
- `leaseId` (Foreign Key)
- `tenantId` (Foreign Key)
- `propertyId` (Foreign Key)
- `status` (for filtering)
- `dueDate` (for finding overdue payments)
- `paidDate` (for payment history)

---

## Optional Tables

### Table: PropertyManagers

**Purpose**: Track property managers (if needed)

| Field Name | Type | Required | Description |
|------------|------|----------|-------------|
| `id` | string | Yes | Unique identifier |
| `name` | string | Yes | Manager name |
| `email` | string | Yes | Email address |
| `phone` | string | Yes | Phone number |
| `company` | string | No | Company name |
| `propertiesManaged` | string[] | Yes | Array of property IDs |

### Table: Vendors

**Purpose**: Track maintenance vendors/contractors (if needed)

| Field Name | Type | Required | Description |
|------------|------|----------|-------------|
| `id` | string | Yes | Unique identifier |
| `name` | string | Yes | Vendor name |
| `contactInfo.email` | string | No | Email |
| `contactInfo.phone` | string | Yes | Phone |
| `contactInfo.address` | string | No | Address |
| `services` | string[] | Yes | Services provided |
| `rating` | number | No | Rating (1-5) |
| `notes` | string | No | Notes |

---

## Entity Relationship Diagram (ERD)

```
Properties (1) ──< (Many) Leases
Properties (1) ──< (Many) MaintenanceRequests
Tenants (1) ──< (Many) Leases
Tenants (1) ──< (Many) MaintenanceRequests
Tenants (1) ──< (Many) Payments
Leases (1) ──< (Many) Payments
PropertyManagers (1) ──< (Many) Properties
Vendors (1) ──< (Many) MaintenanceRequests
```

---

## Data Validation Rules

1. **Properties**:
   - `rentPrice` must be provided if `listingType === "rent"`
   - `purchasePrice` must be provided if `listingType === "buy"`
   - `bedrooms` and `bathrooms` must be >= 0
   - `size` must be > 0

2. **Leases**:
   - `leaseEndDate` must be after `leaseStartDate`
   - `dueDate` must be between 1-31
   - `monthlyRent` must be > 0

3. **Payments**:
   - `amount` must be > 0
   - `periodEnd` must be after `periodStart`
   - `paidDate` can only be set if `status === "paid"`

4. **MaintenanceRequests**:
   - `dateCompleted` can only be set if `status === "complete"`
   - `actualCost` should be set when `status === "complete"`

---

## Sample Data Requirements

- **Properties**: 20 records (mix of buy/rent, different types)
- **Tenants**: 10 records (some with active leases, some without)
- **Leases**: 10 records (mix of active, expired, pending)
- **MaintenanceRequests**: 5-10 records (mix of statuses)
- **Payments**: 30-50 records (multiple payments per lease)

