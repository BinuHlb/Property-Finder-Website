import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../features/common/DashboardLayout';
import { TenantDashboard } from '../features/tenants/TenantDashboard';
import { MaintenanceTracker } from '../features/tenants/MaintenanceTracker';
import { Button } from '../components/ui/button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { getTenantById, getMaintenanceRequestsByTenantId } from '../data/mockData';

interface TenantDashboardPageProps {
  tenantId: string;
}

export const TenantDashboardPage: React.FC<TenantDashboardPageProps> = ({
  tenantId = 'tenant-001',
}) => {
  const [view, setView] = useState<'dashboard' | 'maintenance'>('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tenant, setTenant] = useState(getTenantById(tenantId));
  const [maintenanceRequests, setMaintenanceRequests] = useState(
    tenant ? getMaintenanceRequestsByTenantId(tenantId) : []
  );

  // Simulate loading data
  useEffect(() => {
    setIsLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      try {
        const foundTenant = getTenantById(tenantId);
        if (!foundTenant) {
          setError(`Tenant with ID "${tenantId}" not found`);
        } else {
          setTenant(foundTenant);
          setMaintenanceRequests(getMaintenanceRequestsByTenantId(tenantId));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load tenant data');
      } finally {
        setIsLoading(false);
      }
    }, 600);
  }, [tenantId]);

  const tenantPropertyId = tenant?.currentPropertyId;

  if (isLoading) {
    return (
      <DashboardLayout title="Loading Dashboard...">
        <div className="py-20">
          <LoadingSpinner size="lg" text="Loading tenant data..." />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !tenant) {
    return (
      <DashboardLayout title="Error">
        <ErrorState
          title="Tenant Not Found"
          message={error || `Tenant with ID "${tenantId}" not found.`}
          onRetry={() => {
            setError(null);
            setIsLoading(true);
            setTimeout(() => {
              const foundTenant = getTenantById(tenantId);
              if (foundTenant) {
                setTenant(foundTenant);
                setMaintenanceRequests(getMaintenanceRequestsByTenantId(tenantId));
                setError(null);
              } else {
                setError(`Tenant with ID "${tenantId}" not found`);
              }
              setIsLoading(false);
            }, 600);
          }}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title={`Welcome, ${tenant.name.firstName}!`}
      subtitle="Manage your rental property and maintenance requests"
      actions={
        <div className="flex gap-2">
          <Button
            variant={view === 'dashboard' ? 'default' : 'outline'}
            onClick={() => setView('dashboard')}
          >
            Dashboard
          </Button>
          <Button
            variant={view === 'maintenance' ? 'default' : 'outline'}
            onClick={() => setView('maintenance')}
          >
            Maintenance
          </Button>
        </div>
      }
    >
      {view === 'dashboard' && (
        <TenantDashboard tenant={tenant} />
      )}

      {view === 'maintenance' && (
        <MaintenanceTracker
          maintenanceRequests={maintenanceRequests}
          tenantId={tenantId}
          propertyId={tenantPropertyId}
          onCreateRequest={() => {
            // Handle create maintenance request
            console.log('Maintenance request created');
          }}
        />
      )}
    </DashboardLayout>
  );
};
