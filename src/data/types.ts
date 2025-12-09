/**
 * TypeScript Interfaces for Property Management System
 * These types define the structure of all entities in the system
 */

// Property Types
export type PropertyType = "apartment" | "house" | "villa" | "penthouse" | "studio" | "condo" | "townhouse";
export type PropertyStatus = "vacant" | "occupied" | "maintenance" | "pending";
export type ListingType = "buy" | "rent";

// Lease Status
export type LeaseStatus = "active" | "expired" | "terminated" | "pending";

// Maintenance Request Status
export type MaintenanceStatus = "new" | "in_progress" | "complete" | "cancelled";

// Payment Status
export type PaymentStatus = "paid" | "pending" | "overdue" | "partial";

/**
 * Properties Table
 * Main entity for property listings
 */
export interface Property {
  id: string;
  title: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  type: PropertyType;
  listingType: ListingType; // "buy" or "rent"
  
  // Size and dimensions
  size: number; // in square meters (M²)
  bedrooms: number;
  bathrooms: number;
  parkingSpaces?: number;
  
  // Pricing
  rentPrice?: number; // Monthly rent (for rental properties)
  purchasePrice?: number; // Purchase price (for sale properties)
  securityDeposit?: number;
  monthlyMaintenanceFee?: number;
  
  // Status and availability
  status: PropertyStatus;
  availableFrom?: string; // ISO date string
  availableTo?: string; // ISO date string
  
  // Visuals
  imageUrls: string[]; // Array of image URLs
  featuredImageUrl?: string; // Primary image
  
  // Features and amenities
  features: string[]; // e.g., ["Air Conditioning", "Balcony", "Gym Access"]
  amenities: string[]; // e.g., ["Swimming Pool", "Parking", "Security"]
  description: string;
  
  // Property details
  yearBuilt?: number;
  floorNumber?: number; // For apartments
  totalFloors?: number; // For apartment buildings
  furnished?: boolean;
  petFriendly?: boolean;
  
  // Relationships
  propertyManagerId: string;
  
  // Metadata
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  isFeatured?: boolean;
  views?: number; // Number of views
}

/**
 * Tenants Table
 * Information about tenants/renters
 */
export interface Tenant {
  id: string;
  name: {
    firstName: string;
    lastName: string;
    fullName?: string; // Computed field
  };
  contactInfo: {
    email: string;
    phone: string;
    alternatePhone?: string;
  };
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  
  // Current property relationship
  currentPropertyId?: string; // Linked to Properties table
  
  // Lease information
  leaseStartDate?: string; // ISO date string
  leaseEndDate?: string; // ISO date string
  
  // Payment information
  paymentHistory: Payment[];
  totalPaid?: number;
  outstandingBalance?: number;
  
  // Additional info
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  employmentInfo?: {
    employer: string;
    position: string;
    monthlyIncome?: number;
  };
  
  // Metadata
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  notes?: string; // Internal notes about tenant
}

/**
 * Leases Table
 * Lease agreements between properties and tenants
 */
export interface Lease {
  id: string;
  propertyId: string; // Foreign key to Properties
  tenantId: string; // Foreign key to Tenants
  
  // Lease terms
  monthlyRent: number;
  securityDeposit: number;
  leaseStartDate: string; // ISO date string
  leaseEndDate: string; // ISO date string
  renewalDate?: string; // ISO date string
  
  // Payment schedule
  dueDate: number; // Day of month (1-31)
  lateFee?: number;
  gracePeriodDays?: number;
  
  // Status
  status: LeaseStatus;
  
  // Terms and conditions
  terms?: string; // Additional lease terms
  petPolicy?: string;
  parkingIncluded?: boolean;
  
  // Payment tracking
  totalPaid: number;
  outstandingBalance: number;
  lastPaymentDate?: string; // ISO date string
  
  // Metadata
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  signedDate?: string; // ISO date string
  terminationDate?: string; // ISO date string
  terminationReason?: string;
}

/**
 * Maintenance Requests Table
 * Maintenance and repair requests
 */
export interface MaintenanceRequest {
  id: string;
  propertyId: string; // Foreign key to Properties
  tenantId?: string; // Foreign key to Tenants (optional - could be property manager request)
  
  // Request details
  title: string;
  description: string;
  category: "plumbing" | "electrical" | "hvac" | "appliance" | "structural" | "pest_control" | "cleaning" | "other";
  priority: "low" | "medium" | "high" | "urgent";
  
  // Status tracking
  status: MaintenanceStatus;
  dateSubmitted: string; // ISO date string
  dateCompleted?: string; // ISO date string
  estimatedCompletionDate?: string; // ISO date string
  
  // Vendor/Contractor
  vendorId?: string; // Foreign key to Vendors (if you have a vendors table)
  vendorName?: string; // Can store directly if no vendors table
  vendorContact?: string;
  
  // Cost tracking
  estimatedCost?: number;
  actualCost?: number;
  
  // Additional info
  images?: string[]; // URLs of issue photos
  tenantNotes?: string; // Additional notes from tenant
  managerNotes?: string; // Internal notes from property manager
  resolutionNotes?: string; // Notes about how issue was resolved
  
  // Metadata
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

/**
 * Payment Record
 * Individual payment transactions
 */
export interface Payment {
  id: string;
  leaseId: string; // Foreign key to Leases
  tenantId: string; // Foreign key to Tenants
  propertyId: string; // Foreign key to Properties
  
  // Payment details
  amount: number;
  dueDate: string; // ISO date string
  paidDate?: string; // ISO date string
  status: PaymentStatus;
  
  // Payment method
  paymentMethod?: "cash" | "check" | "bank_transfer" | "credit_card" | "online" | "other";
  transactionId?: string;
  checkNumber?: string;
  
  // Period covered
  periodStart: string; // ISO date string
  periodEnd: string; // ISO date string
  
  // Additional charges
  lateFee?: number;
  otherCharges?: number;
  notes?: string;
  
  // Metadata
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

/**
 * Property Manager (Optional - if you need to track managers)
 */
export interface PropertyManager {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  propertiesManaged: string[]; // Array of property IDs
}

/**
 * Vendor (Optional - for maintenance tracking)
 */
export interface Vendor {
  id: string;
  name: string;
  contactInfo: {
    email?: string;
    phone: string;
    address?: string;
  };
  services: string[]; // Types of services provided
  rating?: number; // 1-5 stars
  notes?: string;
}

