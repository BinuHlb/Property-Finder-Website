-- SQL Schema for Property Management System
-- This is a reference schema that can be adapted to your database system

-- ============================================
-- PROPERTIES TABLE
-- ============================================
CREATE TABLE properties (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    
    -- Address (stored as JSON or separate columns)
    address_street VARCHAR(255) NOT NULL,
    address_city VARCHAR(100) NOT NULL,
    address_state VARCHAR(50) NOT NULL,
    address_zip_code VARCHAR(20) NOT NULL,
    address_country VARCHAR(50) NOT NULL DEFAULT 'USA',
    address_lat DECIMAL(10, 8),
    address_lng DECIMAL(11, 8),
    
    -- Property Details
    type ENUM('apartment', 'house', 'villa', 'penthouse', 'studio', 'condo', 'townhouse') NOT NULL,
    listing_type ENUM('buy', 'rent') NOT NULL,
    size DECIMAL(10, 2) NOT NULL COMMENT 'Size in square meters',
    bedrooms INT NOT NULL,
    bathrooms DECIMAL(3, 1) NOT NULL,
    parking_spaces INT DEFAULT 0,
    
    -- Pricing
    rent_price DECIMAL(10, 2) COMMENT 'Monthly rent (for rental properties)',
    purchase_price DECIMAL(12, 2) COMMENT 'Purchase price (for sale properties)',
    security_deposit DECIMAL(10, 2),
    monthly_maintenance_fee DECIMAL(10, 2),
    
    -- Status
    status ENUM('vacant', 'occupied', 'maintenance', 'pending') NOT NULL DEFAULT 'vacant',
    available_from DATE,
    available_to DATE,
    
    -- Visuals
    image_urls JSON NOT NULL COMMENT 'Array of image URLs',
    featured_image_url VARCHAR(500),
    
    -- Features
    features JSON NOT NULL COMMENT 'Array of feature strings',
    amenities JSON NOT NULL COMMENT 'Array of amenity strings',
    description TEXT NOT NULL,
    
    -- Additional Details
    year_built INT,
    floor_number INT COMMENT 'For apartments',
    total_floors INT COMMENT 'For apartment buildings',
    furnished BOOLEAN DEFAULT FALSE,
    pet_friendly BOOLEAN DEFAULT FALSE,
    
    -- Relationships
    property_manager_id VARCHAR(36) NOT NULL,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_featured BOOLEAN DEFAULT FALSE,
    views INT DEFAULT 0,
    
    -- Constraints
    CHECK (bedrooms >= 0),
    CHECK (bathrooms >= 0),
    CHECK (size > 0),
    CHECK (
        (listing_type = 'rent' AND rent_price IS NOT NULL) OR
        (listing_type = 'buy' AND purchase_price IS NOT NULL)
    )
);

-- Indexes for Properties
CREATE INDEX idx_properties_manager ON properties(property_manager_id);
CREATE INDEX idx_properties_listing_type ON properties(listing_type);
CREATE INDEX idx_properties_type ON properties(type);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_city ON properties(address_city);
CREATE INDEX idx_properties_created ON properties(created_at);

-- ============================================
-- TENANTS TABLE
-- ============================================
CREATE TABLE tenants (
    id VARCHAR(36) PRIMARY KEY,
    
    -- Name
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    
    -- Contact
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    alternate_phone VARCHAR(20),
    
    -- Address (optional)
    address_street VARCHAR(255),
    address_city VARCHAR(100),
    address_state VARCHAR(50),
    address_zip_code VARCHAR(20),
    
    -- Current Property
    current_property_id VARCHAR(36),
    lease_start_date DATE,
    lease_end_date DATE,
    
    -- Payment Summary
    total_paid DECIMAL(12, 2) DEFAULT 0,
    outstanding_balance DECIMAL(12, 2) DEFAULT 0,
    
    -- Emergency Contact
    emergency_contact_name VARCHAR(200),
    emergency_contact_relationship VARCHAR(50),
    emergency_contact_phone VARCHAR(20),
    
    -- Employment
    employer VARCHAR(255),
    position VARCHAR(100),
    monthly_income DECIMAL(10, 2),
    
    -- Metadata
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (current_property_id) REFERENCES properties(id) ON DELETE SET NULL
);

-- Indexes for Tenants
CREATE INDEX idx_tenants_property ON tenants(current_property_id);
CREATE INDEX idx_tenants_email ON tenants(email);
CREATE INDEX idx_tenants_phone ON tenants(phone);

-- ============================================
-- LEASES TABLE
-- ============================================
CREATE TABLE leases (
    id VARCHAR(36) PRIMARY KEY,
    property_id VARCHAR(36) NOT NULL,
    tenant_id VARCHAR(36) NOT NULL,
    
    -- Lease Terms
    monthly_rent DECIMAL(10, 2) NOT NULL,
    security_deposit DECIMAL(10, 2) NOT NULL,
    lease_start_date DATE NOT NULL,
    lease_end_date DATE NOT NULL,
    renewal_date DATE,
    
    -- Payment Schedule
    due_date INT NOT NULL COMMENT 'Day of month (1-31)',
    late_fee DECIMAL(10, 2),
    grace_period_days INT DEFAULT 5,
    
    -- Status
    status ENUM('active', 'expired', 'terminated', 'pending') NOT NULL DEFAULT 'pending',
    
    -- Terms
    terms TEXT,
    pet_policy VARCHAR(255),
    parking_included BOOLEAN DEFAULT FALSE,
    
    -- Payment Tracking
    total_paid DECIMAL(12, 2) DEFAULT 0,
    outstanding_balance DECIMAL(12, 2) DEFAULT 0,
    last_payment_date DATE,
    
    -- Metadata
    signed_date DATE,
    termination_date DATE,
    termination_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Constraints
    CHECK (due_date >= 1 AND due_date <= 31),
    CHECK (lease_end_date > lease_start_date),
    CHECK (monthly_rent > 0)
);

-- Indexes for Leases
CREATE INDEX idx_leases_property ON leases(property_id);
CREATE INDEX idx_leases_tenant ON leases(tenant_id);
CREATE INDEX idx_leases_status ON leases(status);
CREATE INDEX idx_leases_end_date ON leases(lease_end_date);

-- ============================================
-- MAINTENANCE REQUESTS TABLE
-- ============================================
CREATE TABLE maintenance_requests (
    id VARCHAR(36) PRIMARY KEY,
    property_id VARCHAR(36) NOT NULL,
    tenant_id VARCHAR(36),
    
    -- Request Details
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category ENUM('plumbing', 'electrical', 'hvac', 'appliance', 'structural', 'pest_control', 'cleaning', 'other') NOT NULL,
    priority ENUM('low', 'medium', 'high', 'urgent') NOT NULL DEFAULT 'medium',
    
    -- Status Tracking
    status ENUM('new', 'in_progress', 'complete', 'cancelled') NOT NULL DEFAULT 'new',
    date_submitted DATE NOT NULL,
    date_completed DATE,
    estimated_completion_date DATE,
    
    -- Vendor
    vendor_id VARCHAR(36),
    vendor_name VARCHAR(255),
    vendor_contact VARCHAR(50),
    
    -- Cost
    estimated_cost DECIMAL(10, 2),
    actual_cost DECIMAL(10, 2),
    
    -- Additional Info
    images JSON COMMENT 'Array of image URLs',
    tenant_notes TEXT,
    manager_notes TEXT,
    resolution_notes TEXT,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE SET NULL
);

-- Indexes for Maintenance Requests
CREATE INDEX idx_maintenance_property ON maintenance_requests(property_id);
CREATE INDEX idx_maintenance_tenant ON maintenance_requests(tenant_id);
CREATE INDEX idx_maintenance_status ON maintenance_requests(status);
CREATE INDEX idx_maintenance_priority ON maintenance_requests(priority);
CREATE INDEX idx_maintenance_submitted ON maintenance_requests(date_submitted);

-- ============================================
-- PAYMENTS TABLE
-- ============================================
CREATE TABLE payments (
    id VARCHAR(36) PRIMARY KEY,
    lease_id VARCHAR(36) NOT NULL,
    tenant_id VARCHAR(36) NOT NULL,
    property_id VARCHAR(36) NOT NULL,
    
    -- Payment Details
    amount DECIMAL(10, 2) NOT NULL,
    due_date DATE NOT NULL,
    paid_date DATE,
    status ENUM('paid', 'pending', 'overdue', 'partial') NOT NULL DEFAULT 'pending',
    
    -- Payment Method
    payment_method ENUM('cash', 'check', 'bank_transfer', 'credit_card', 'online', 'other'),
    transaction_id VARCHAR(100),
    check_number VARCHAR(50),
    
    -- Period
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    
    -- Additional Charges
    late_fee DECIMAL(10, 2) DEFAULT 0,
    other_charges DECIMAL(10, 2) DEFAULT 0,
    notes TEXT,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (lease_id) REFERENCES leases(id) ON DELETE CASCADE,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
    
    -- Constraints
    CHECK (amount > 0),
    CHECK (period_end > period_start)
);

-- Indexes for Payments
CREATE INDEX idx_payments_lease ON payments(lease_id);
CREATE INDEX idx_payments_tenant ON payments(tenant_id);
CREATE INDEX idx_payments_property ON payments(property_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_due_date ON payments(due_date);
CREATE INDEX idx_payments_paid_date ON payments(paid_date);

-- ============================================
-- PROPERTY MANAGERS TABLE (Optional)
-- ============================================
CREATE TABLE property_managers (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    company VARCHAR(255),
    properties_managed JSON COMMENT 'Array of property IDs',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- VENDORS TABLE (Optional)
-- ============================================
CREATE TABLE vendors (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(500),
    services JSON NOT NULL COMMENT 'Array of service types',
    rating DECIMAL(2, 1) COMMENT 'Rating 1-5',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5))
);

-- ============================================
-- VIEWS (Useful Queries)
-- ============================================

-- View: Active Leases with Property and Tenant Info
CREATE VIEW active_leases_view AS
SELECT 
    l.id,
    l.monthly_rent,
    l.lease_start_date,
    l.lease_end_date,
    l.status,
    p.title AS property_title,
    p.address_city,
    p.address_state,
    t.first_name || ' ' || t.last_name AS tenant_name,
    t.email AS tenant_email,
    t.phone AS tenant_phone
FROM leases l
JOIN properties p ON l.property_id = p.id
JOIN tenants t ON l.tenant_id = t.id
WHERE l.status = 'active';

-- View: Overdue Payments
CREATE VIEW overdue_payments_view AS
SELECT 
    p.id,
    p.amount,
    p.due_date,
    p.status,
    DATEDIFF(CURDATE(), p.due_date) AS days_overdue,
    t.first_name || ' ' || t.last_name AS tenant_name,
    prop.title AS property_title
FROM payments p
JOIN tenants t ON p.tenant_id = t.id
JOIN properties prop ON p.property_id = prop.id
WHERE p.status IN ('pending', 'overdue')
AND p.due_date < CURDATE();

-- View: Pending Maintenance Requests
CREATE VIEW pending_maintenance_view AS
SELECT 
    mr.id,
    mr.title,
    mr.priority,
    mr.date_submitted,
    p.title AS property_title,
    t.first_name || ' ' || t.last_name AS tenant_name
FROM maintenance_requests mr
JOIN properties p ON mr.property_id = p.id
LEFT JOIN tenants t ON mr.tenant_id = t.id
WHERE mr.status IN ('new', 'in_progress')
ORDER BY 
    CASE mr.priority
        WHEN 'urgent' THEN 1
        WHEN 'high' THEN 2
        WHEN 'medium' THEN 3
        WHEN 'low' THEN 4
    END,
    mr.date_submitted ASC;

