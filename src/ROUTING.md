# Routing and State Management

## Routing Setup

React Router DOM has been installed and configured with the following routes:

### Route Structure

```
/ → LandingPage (Public)
/login → LoginPage (Public, redirects if authenticated)
/manager/dashboard → ManagerDashboardPage (Protected - Manager only)
/tenant/dashboard → TenantDashboardPage (Protected - Tenant only)
/property/:id → PropertyDetailPage (Public, loads property by ID)
```

### Authentication Flow

1. **Login** (`/login`)
   - Username/Password authentication
   - Manager: `username: manager`, `password: 123`
   - Tenant: `username: tenant`, `password: 456`
   - On success: Redirects to appropriate dashboard
   - On failure: Shows error message

2. **Protected Routes**
   - Automatically redirect to `/login` if not authenticated
   - Role-based access control (Manager vs Tenant)

3. **Logout**
   - Available in Header when authenticated
   - Clears auth state and redirects to login

## Loading States

### Components Created

1. **LoadingSpinner** (`components/common/LoadingSpinner.tsx`)
   - Animated spinner with optional text
   - Sizes: sm, md, lg
   - Dark mode support

2. **SkeletonLoader** (`components/common/SkeletonLoader.tsx`)
   - Property card skeletons
   - Multiple skeleton support
   - Dark mode support

### Implementation

- **LandingPage**: Shows loading spinner when fetching/searching properties
- **PropertyDetailPage**: Shows loading spinner while fetching property by ID
- **ManagerDashboardPage**: Shows loading spinner while loading dashboard data
- **TenantDashboardPage**: Shows loading spinner while loading tenant data
- **PropertiesList**: Shows skeleton loaders when `isLoading={true}`

## Error States

### Component Created

**ErrorState** (`components/common/ErrorState.tsx`)
- Displays error messages with icon
- Optional retry button
- Dark mode support
- User-friendly error messages

### Implementation

- **PropertyDetailPage**: Shows error if property ID not found
- **ManagerDashboardPage**: Shows error if manager not found
- **TenantDashboardPage**: Shows error if tenant not found
- **LandingPage**: Shows error if property search fails

## Mock API Simulation

All data fetching is simulated with `setTimeout` to mimic API calls:

```typescript
// Example pattern used throughout
setTimeout(() => {
  // Fetch data
  const data = getDataById(id);
  if (!data) {
    setError('Not found');
  } else {
    setData(data);
  }
  setIsLoading(false);
}, 500-800ms); // Simulated network delay
```

## Navigation

- Property cards navigate to `/property/:id` when clicked
- Login redirects to appropriate dashboard
- Logout redirects to `/login`
- Back buttons use `navigate(-1)` or `navigate('/')`

## Usage Examples

### Navigate to Property Detail
```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate(`/property/${property.id}`);
```

### Check Authentication
```typescript
import { useAuth } from './contexts/AuthContext';

const { isAuthenticated, userType, userId } = useAuth();
```

### Show Loading State
```typescript
if (isLoading) {
  return <LoadingSpinner size="lg" darkMode={darkMode} text="Loading..." />;
}
```

### Show Error State
```typescript
if (error) {
  return (
    <ErrorState
      title="Error"
      message={error}
      onRetry={handleRetry}
      darkMode={darkMode}
    />
  );
}
```

