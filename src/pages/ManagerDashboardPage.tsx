import React, { useState, useMemo, useEffect } from 'react';
import { DashboardLayout } from '../features/common/DashboardLayout';
import { PropertiesList } from '../features/properties/PropertiesList';
import { PropertyDetail } from '../features/properties/PropertyDetail';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { 
  leases, 
  maintenanceRequests, 
  payments,
  propertyManagers,
  getPropertiesByManagerId,
  getActiveLeases,
  getMaintenanceRequestsByStatus,
  getOverduePayments,
  getTenantById,
} from '../data/mockData';
import { Property } from '../data/types';
import { Home, Users, AlertCircle, DollarSign, TrendingUp, Wrench } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { useTheme } from '../contexts/ThemeContext';

interface ManagerDashboardPageProps {
  managerId: string;
}

export const ManagerDashboardPage: React.FC<ManagerDashboardPageProps> = ({
  managerId = 'pm-001',
}) => {
  const { theme } = useTheme();
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [view, setView] = useState<'overview' | 'properties' | 'tenants' | 'maintenance'>('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Simulate loading data
  useEffect(() => {
    setIsLoading(true);
    setError(null);
    
    // Simulate API call
    setTimeout(() => {
      try {
        // Check if manager exists
        const manager = propertyManagers.find(pm => pm.id === managerId);
        if (!manager) {
          setError(`Manager with ID "${managerId}" not found`);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    }, 600);
  }, [managerId]);

  const managedProperties = getPropertiesByManagerId(managerId);
  const activeLeases = getActiveLeases();
  const pendingMaintenance = getMaintenanceRequestsByStatus('new');
  const inProgressMaintenance = getMaintenanceRequestsByStatus('in_progress');
  const overduePayments = getOverduePayments();

  // Get all tenants for this manager's properties
  const managerTenants = useMemo(() => {
    const propertyIds = managedProperties.map(p => p.id);
    const propertyLeases = leases.filter(l => propertyIds.includes(l.propertyId));
    const tenantIds = [...new Set(propertyLeases.map(l => l.tenantId))];
    return tenantIds.map(id => getTenantById(id)).filter(Boolean);
  }, [managedProperties]);

  // Calculate metrics using array methods on mock data
  const managerLeases = useMemo(() => {
    const propertyIds = managedProperties.map(p => p.id);
    return leases.filter(l => propertyIds.includes(l.propertyId) && l.status === 'active');
  }, [managedProperties]);

  // Total Rent Roll: Use .reduce() on MOCK_LEASES array to sum the monthlyRent field
  const totalRentRoll = useMemo(() => {
    return managerLeases.reduce((sum, lease) => sum + lease.monthlyRent, 0);
  }, [managerLeases]);

  // Vacant Units: Use .filter() on MOCK_PROPERTIES where status === 'vacant'
  const vacantUnits = useMemo(() => {
    return managedProperties.filter(p => p.status === 'vacant').length;
  }, [managedProperties]);

  // Open Maintenance: Use .filter() on MOCK_MAINTENANCE where status !== 'complete'
  const openMaintenance = useMemo(() => {
    const propertyIds = managedProperties.map(p => p.id);
    return maintenanceRequests.filter(m => 
      propertyIds.includes(m.propertyId) && m.status !== 'complete'
    ).length;
  }, [managedProperties]);

  const stats = {
    totalProperties: managedProperties.length,
    occupiedProperties: managedProperties.filter(p => p.status === 'occupied').length,
    vacantProperties: vacantUnits,
    activeLeases: managerLeases.length,
    totalTenants: managerTenants.length,
    pendingMaintenance: openMaintenance,
    overduePayments: overduePayments.filter(p => 
      managedProperties.some(prop => prop.id === p.propertyId)
    ).length,
    totalRevenue: payments
      .filter(p => p.status === 'paid' && managedProperties.some(prop => prop.id === p.propertyId))
      .reduce((sum, p) => sum + p.amount, 0),
    totalRentRoll, // New KPI
  };

  if (selectedProperty) {
    return (
      <DashboardLayout
        title="Property Details"
      >
        <PropertyDetail
          property={selectedProperty}
          darkMode={theme === 'dark'}
          onBack={() => setSelectedProperty(null)}
        />
      </DashboardLayout>
    );
  }

  if (isLoading) {
    return (
      <DashboardLayout
        title="Loading Dashboard..."
      >
        <div className="py-20">
          <LoadingSpinner size="lg" text="Loading dashboard data..." />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout
        title="Error"
      >
        <ErrorState
          title="Failed to Load Dashboard"
          message={error}
          onRetry={() => {
            setError(null);
            setIsLoading(true);
            setTimeout(() => setIsLoading(false), 600);
          }}
          darkMode={theme === 'dark'}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title="Manager Dashboard"
      subtitle="Manage your properties, tenants, and maintenance requests"
      actions={
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={view === 'overview' ? 'default' : 'outline'} 
            onClick={() => setView('overview')}
            size="sm"
          >
            Overview
          </Button>
          <Button 
            variant={view === 'properties' ? 'default' : 'outline'} 
            onClick={() => setView('properties')}
            size="sm"
          >
            Properties
          </Button>
          <Button 
            variant={view === 'tenants' ? 'default' : 'outline'} 
            onClick={() => setView('tenants')}
            size="sm"
          >
            Tenants
          </Button>
          <Button 
            variant={view === 'maintenance' ? 'default' : 'outline'} 
            onClick={() => setView('maintenance')}
            size="sm"
          >
            Maintenance
          </Button>
        </div>
      }
    >
      {view === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Total Properties
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalProperties}
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <Home className="w-8 h-8 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Active Leases
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.activeLeases}
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <Users className="w-8 h-8 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Total Tenants
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalTenants}
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <Users className="w-8 h-8 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Pending Maintenance
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stats.pendingMaintenance}
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <AlertCircle className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Total Rent Roll
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      ${totalRentRoll.toLocaleString()}/mo
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <DollarSign className="w-8 h-8 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Vacant Units
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {vacantUnits}
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <Home className="w-8 h-8 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Total Revenue
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      ${(stats.totalRevenue / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Button onClick={() => setView('properties')} className="w-full" variant="outline">
                  View All Properties
                </Button>
                <Button onClick={() => setView('maintenance')} className="w-full" variant="outline">
                  View Maintenance Requests
                </Button>
                <Button className="w-full" variant="outline">
                  Add New Property
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Properties */}
          <Card>
            <CardHeader>
              <CardTitle>Your Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <PropertiesList
                properties={managedProperties.slice(0, 6)}
                darkMode={theme === 'dark'}
                onPropertyClick={setSelectedProperty}
              />
            </CardContent>
          </Card>

          {/* Recent Tenants */}
          <Card>
            <CardHeader>
              <CardTitle>Active Tenants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {managerTenants.slice(0, 5).map((tenant) => {
                  if (!tenant) return null;
                  const tenantLease = activeLeases.find(l => l.tenantId === tenant.id);
                  const property = tenant.currentPropertyId ? managedProperties.find(p => p.id === tenant.currentPropertyId) : null;
                  
                  return (
                    <div
                      key={tenant.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground">
                          {tenant.name.firstName} {tenant.name.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {property?.title || 'No property assigned'}
                        </p>
                        {tenantLease && (
                          <p className="text-xs mt-1 text-muted-foreground">
                            ${tenantLease.monthlyRent.toLocaleString()}/month
                          </p>
                        )}
                      </div>
                      <Badge variant={tenant.currentPropertyId ? 'default' : 'secondary'}>
                        {tenant.currentPropertyId ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Maintenance Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Maintenance Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[...pendingMaintenance, ...inProgressMaintenance]
                  .filter(m => managedProperties.some(p => p.id === m.propertyId))
                  .slice(0, 5)
                  .map((request) => {
                    const property = managedProperties.find(p => p.id === request.propertyId);
                    return (
                      <div
                        key={request.id}
                        className="flex items-start justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Wrench className="w-4 h-4 text-muted-foreground" />
                            <p className="font-semibold text-sm text-foreground">
                              {request.title}
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {property?.title} • {request.category.replace('_', ' ')}
                          </p>
                        </div>
                        <Badge 
                          variant={request.status === 'new' ? 'default' : 'secondary'}
                          className={
                            request.priority === 'urgent' ? 'bg-destructive' :
                            request.priority === 'high' ? 'bg-orange-500' :
                            undefined
                          }
                        >
                          {request.priority}
                        </Badge>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {view === 'tenants' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">
              All Tenants ({managerTenants.length})
            </h2>
          </div>
          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-4">Name</TableHead>
                    <TableHead className="px-4">Property</TableHead>
                    <TableHead className="px-4">Email</TableHead>
                    <TableHead className="px-4">Phone</TableHead>
                    <TableHead className="px-4">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {managerTenants.map((tenant) => {
                    if (!tenant) return null;
                    const property = tenant.currentPropertyId ? managedProperties.find(p => p.id === tenant.currentPropertyId) : null;
                    return (
                      <TableRow key={tenant.id}>
                        <TableCell className="px-4 font-medium">
                          {tenant.name.firstName} {tenant.name.lastName}
                        </TableCell>
                        <TableCell className="px-4">{property?.title || 'N/A'}</TableCell>
                        <TableCell className="px-4">{tenant.contactInfo.email}</TableCell>
                        <TableCell className="px-4">{tenant.contactInfo.phone}</TableCell>
                        <TableCell className="px-4">
                          <Badge variant={tenant.currentPropertyId ? 'default' : 'secondary'}>
                            {tenant.currentPropertyId ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {view === 'properties' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">
              All Properties ({managedProperties.length})
            </h2>
            <Button>Add New Property</Button>
          </div>
          <PropertiesList
            properties={managedProperties}
            darkMode={theme === 'dark'}
            onPropertyClick={setSelectedProperty}
          />
        </div>
      )}

      {view === 'maintenance' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">
              Maintenance Requests ({[...pendingMaintenance, ...inProgressMaintenance].filter(m => 
                managedProperties.some(p => p.id === m.propertyId)
              ).length})
            </h2>
            <Button>Create Request</Button>
          </div>
          <div className="space-y-4">
            {[...pendingMaintenance, ...inProgressMaintenance]
              .filter(m => managedProperties.some(p => p.id === m.propertyId))
              .map((request) => {
                const property = managedProperties.find(p => p.id === request.propertyId);
                const tenant = request.tenantId ? getTenantById(request.tenantId) : null;
                
                return (
                  <Card key={request.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <CardTitle>{request.title}</CardTitle>
                          <p className="text-sm mt-1 text-muted-foreground">
                            {request.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>Property: {property?.title}</span>
                            {tenant && (
                              <span>Tenant: {tenant.name.firstName} {tenant.name.lastName}</span>
                            )}
                            <span>Category: {request.category.replace('_', ' ')}</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 items-end flex-shrink-0">
                          <Badge 
                            variant={request.status === 'new' ? 'default' : 'secondary'}
                            className={
                              request.priority === 'urgent' ? 'bg-destructive' :
                              request.priority === 'high' ? 'bg-orange-500' :
                              request.priority === 'medium' ? 'bg-yellow-500' :
                              undefined
                            }
                          >
                            {request.priority}
                          </Badge>
                          <Badge variant={request.status === 'new' ? 'default' : 'secondary'}>
                            {request.status.replace('_', ' ')}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
                        <div className="space-y-1">
                          <p className="text-muted-foreground">
                            Submitted: {new Date(request.dateSubmitted).toLocaleDateString()}
                          </p>
                          {request.estimatedCost && (
                            <p className="text-muted-foreground">
                              Estimated Cost: ${request.estimatedCost}
                            </p>
                          )}
                        </div>
                        {request.vendorName && (
                          <div>
                            <p className="text-muted-foreground">
                              Vendor: {request.vendorName}
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

