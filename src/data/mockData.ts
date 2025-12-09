/**
 * Mock Data Loader
 * Centralized import and export of all mock data
 */

import propertiesData from './mock/properties.json';
import tenantsData from './mock/tenants.json';
import leasesData from './mock/leases.json';
import maintenanceRequestsData from './mock/maintenanceRequests.json';
import paymentsData from './mock/payments.json';
import propertyManagersData from './mock/propertyManagers.json';
import vendorsData from './mock/vendors.json';

import type { 
  Property, 
  Tenant, 
  Lease, 
  MaintenanceRequest, 
  Payment, 
  PropertyManager, 
  Vendor 
} from './types';

// Type assertions for imported JSON data
export const properties: Property[] = propertiesData as Property[];
export const tenants: Tenant[] = tenantsData as Tenant[];
export const leases: Lease[] = leasesData as Lease[];
export const maintenanceRequests: MaintenanceRequest[] = maintenanceRequestsData as MaintenanceRequest[];
export const payments: Payment[] = paymentsData as Payment[];
export const propertyManagers: PropertyManager[] = propertyManagersData as PropertyManager[];
export const vendors: Vendor[] = vendorsData as Vendor[];

// Export as MOCK_PROPERTIES for easier reference
export const MOCK_PROPERTIES: Property[] = properties;

/**
 * Helper functions to query mock data
 */

// Properties
export const getPropertyById = (id: string): Property | undefined => {
  return properties.find(p => p.id === id);
};

export const getPropertiesByType = (type: Property['type']): Property[] => {
  return properties.filter(p => p.type === type);
};

export const getPropertiesByListingType = (listingType: 'buy' | 'rent'): Property[] => {
  return properties.filter(p => p.listingType === listingType);
};

export const getPropertiesByStatus = (status: Property['status']): Property[] => {
  return properties.filter(p => p.status === status);
};

// Tenants
export const getTenantById = (id: string): Tenant | undefined => {
  return tenants.find(t => t.id === id);
};

export const getTenantsByPropertyId = (propertyId: string): Tenant[] => {
  return tenants.filter(t => t.currentPropertyId === propertyId);
};

// Leases
export const getLeaseById = (id: string): Lease | undefined => {
  return leases.find(l => l.id === id);
};

export const getLeasesByPropertyId = (propertyId: string): Lease[] => {
  return leases.filter(l => l.propertyId === propertyId);
};

export const getLeasesByTenantId = (tenantId: string): Lease[] => {
  return leases.filter(l => l.tenantId === tenantId);
};

export const getActiveLeases = (): Lease[] => {
  return leases.filter(l => l.status === 'active');
};

// Maintenance Requests
export const getMaintenanceRequestById = (id: string): MaintenanceRequest | undefined => {
  return maintenanceRequests.find(m => m.id === id);
};

export const getMaintenanceRequestsByPropertyId = (propertyId: string): MaintenanceRequest[] => {
  return maintenanceRequests.filter(m => m.propertyId === propertyId);
};

export const getMaintenanceRequestsByTenantId = (tenantId: string): MaintenanceRequest[] => {
  return maintenanceRequests.filter(m => m.tenantId === tenantId);
};

export const getMaintenanceRequestsByStatus = (status: MaintenanceRequest['status']): MaintenanceRequest[] => {
  return maintenanceRequests.filter(m => m.status === status);
};

// Payments
export const getPaymentById = (id: string): Payment | undefined => {
  return payments.find(p => p.id === id);
};

export const getPaymentsByLeaseId = (leaseId: string): Payment[] => {
  return payments.filter(p => p.leaseId === leaseId);
};

export const getPaymentsByTenantId = (tenantId: string): Payment[] => {
  return payments.filter(p => p.tenantId === tenantId);
};

export const getPaymentsByPropertyId = (propertyId: string): Payment[] => {
  return payments.filter(p => p.propertyId === propertyId);
};

export const getOverduePayments = (): Payment[] => {
  const today = new Date();
  return payments.filter(p => {
    if (p.status === 'paid') return false;
    const dueDate = new Date(p.dueDate);
    return dueDate < today;
  });
};

// Property Managers
export const getPropertyManagerById = (id: string): PropertyManager | undefined => {
  return propertyManagers.find(pm => pm.id === id);
};

export const getPropertiesByManagerId = (managerId: string): Property[] => {
  return properties.filter(p => p.propertyManagerId === managerId);
};

// Vendors
export const getVendorById = (id: string): Vendor | undefined => {
  return vendors.find(v => v.id === id);
};

/**
 * Combined data queries
 */

export const getPropertyWithDetails = (propertyId: string) => {
  const property = getPropertyById(propertyId);
  if (!property) return null;

  const propertyLeases = getLeasesByPropertyId(propertyId);
  const activeLease = propertyLeases.find(l => l.status === 'active');
  const tenant = activeLease ? getTenantById(activeLease.tenantId) : null;
  const maintenanceRequests = getMaintenanceRequestsByPropertyId(propertyId);
  const payments = activeLease ? getPaymentsByLeaseId(activeLease.id) : [];

  return {
    property,
    lease: activeLease,
    tenant,
    maintenanceRequests,
    payments,
  };
};

export const getTenantWithDetails = (tenantId: string) => {
  const tenant = getTenantById(tenantId);
  if (!tenant) return null;

  const tenantLeases = getLeasesByTenantId(tenantId);
  const activeLease = tenantLeases.find(l => l.status === 'active');
  const property = activeLease ? getPropertyById(activeLease.propertyId) : null;
  const maintenanceRequests = getMaintenanceRequestsByTenantId(tenantId);
  const payments = activeLease ? getPaymentsByLeaseId(activeLease.id) : [];

  return {
    tenant,
    lease: activeLease,
    property,
    maintenanceRequests,
    payments,
  };
};

