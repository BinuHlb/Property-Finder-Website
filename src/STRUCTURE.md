# Project File Structure

This document outlines the clean, scalable file structure for the Property Management System.

## Directory Structure

```
src/
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── Button.tsx       # Enhanced button component with loading state
│   │   ├── Card.tsx         # Card components with dark mode support
│   │   └── FormField.tsx    # Form input components (TextInput, TextareaInput, SelectInput)
│   ├── ui/                  # shadcn/ui components (existing)
│   └── ...                  # Other existing components
│
├── data/
│   ├── mock/                # Mock JSON data files
│   │   ├── properties.json
│   │   ├── tenants.json
│   │   ├── leases.json
│   │   ├── maintenanceRequests.json
│   │   ├── payments.json
│   │   ├── propertyManagers.json
│   │   ├── vendors.json
│   │   └── README.md
│   ├── mockData.ts          # Centralized mock data loader with helper functions
│   ├── types.ts             # TypeScript interfaces for all entities
│   ├── schema.md            # Database schema documentation
│   └── schema.sql           # SQL schema reference
│
├── features/                # Feature-based modules
│   ├── common/
│   │   └── DashboardLayout.tsx    # Shared dashboard layout component
│   ├── properties/
│   │   ├── PropertiesList.tsx      # Property listing component
│   │   └── PropertyDetail.tsx      # Property detail view
│   └── tenants/
│       ├── TenantDashboard.tsx     # Tenant dashboard view
│       └── MaintenanceTracker.tsx   # Maintenance request tracker
│
├── pages/                   # Page-level components
│   ├── LandingPage.tsx      # Main landing/search page
│   ├── LoginPage.tsx         # Authentication page
│   ├── ManagerDashboardPage.tsx    # Property manager dashboard
│   └── TenantDashboardPage.tsx     # Tenant dashboard
│
├── hooks/                   # Custom React hooks
│   └── usePropertyFilters.ts
│
└── ...                      # Other existing files
```

## Component Hierarchy

### Common Components (`components/common/`)
- **Button**: Enhanced button with loading states, variants, and sizes
- **Card**: Card components with dark mode support (CardHeader, CardTitle, CardContent, CardFooter)
- **FormField**: Form input components with validation and error handling
  - TextInput
  - TextareaInput
  - SelectInput

### Feature Components (`features/`)

#### Properties
- **PropertiesList**: Displays a grid of property cards with loading and empty states
- **PropertyDetail**: Detailed property view with images, features, pricing, and tenant info

#### Tenants
- **TenantDashboard**: Tenant overview with lease info, payments, and contact details
- **MaintenanceTracker**: Maintenance request management with status tracking

#### Common
- **DashboardLayout**: Shared layout wrapper for dashboard pages with header, footer, and content area

### Pages (`pages/`)

1. **LandingPage**: Main property search and listing page
2. **LoginPage**: Authentication page with tenant/manager selection
3. **ManagerDashboardPage**: Property manager dashboard with overview, properties, and maintenance
4. **TenantDashboardPage**: Tenant dashboard with property info and maintenance tracking

## Data Layer

### Mock Data (`data/mockData.ts`)
Centralized data loader with helper functions:
- Direct imports of all JSON data files
- Query functions: `getPropertyById`, `getTenantsByPropertyId`, etc.
- Combined queries: `getPropertyWithDetails`, `getTenantWithDetails`

### Types (`data/types.ts`)
TypeScript interfaces for:
- Property
- Tenant
- Lease
- MaintenanceRequest
- Payment
- PropertyManager
- Vendor

## Usage Examples

### Using Mock Data
```typescript
import { properties, getPropertyById, getPropertiesByListingType } from './data/mockData';

// Get all rental properties
const rentals = getPropertiesByListingType('rent');

// Get property with full details
const propertyDetails = getPropertyWithDetails('prop-001');
```

### Using Feature Components
```typescript
import { PropertiesList } from './features/properties/PropertiesList';
import { TenantDashboard } from './features/tenants/TenantDashboard';

// In your page component
<PropertiesList 
  properties={properties} 
  darkMode={darkMode}
  onPropertyClick={handlePropertyClick}
/>
```

### Using Common Components
```typescript
import { Button } from './components/common/Button';
import { Card, CardHeaderComponent, CardTitleComponent } from './components/common/Card';
import { TextInput } from './components/common/FormField';

<Card darkMode={darkMode}>
  <CardHeaderComponent>
    <CardTitleComponent darkMode={darkMode}>Title</CardTitleComponent>
  </CardHeaderComponent>
</Card>
```

## Benefits of This Structure

1. **Scalability**: Feature-based organization makes it easy to add new features
2. **Reusability**: Common components can be used across features
3. **Maintainability**: Clear separation of concerns
4. **Type Safety**: Full TypeScript support with shared types
5. **Mock Data**: Easy to replace with real API calls later
6. **Dark Mode**: Consistent dark mode support throughout

## Next Steps

1. Set up routing (React Router) to navigate between pages
2. Add state management (Context API or Redux) if needed
3. Replace mock data with API calls
4. Add authentication flow
5. Implement form validation
6. Add error boundaries
7. Add loading states and error handling

