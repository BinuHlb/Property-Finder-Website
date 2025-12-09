import React from 'react';
import { Property, Lease, Tenant, MaintenanceRequest } from '../../data/types';
import { Card, CardHeaderComponent, CardTitleComponent, CardContentComponent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/ui/badge';
import { MapPin, Bed, Bath, Square, Calendar, DollarSign, Key, AlertCircle } from 'lucide-react';
import { cn } from '../../components/ui/utils';
import { getLeasesByPropertyId, getTenantById, getMaintenanceRequestsByPropertyId } from '../../data/mockData';

interface PropertyDetailProps {
  property: Property;
  darkMode: boolean;
  onBack?: () => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({
  property,
  darkMode,
  onBack,
}) => {
  const leases = getLeasesByPropertyId(property.id);
  const activeLease = leases.find(l => l.status === 'active');
  const tenant = activeLease ? getTenantById(activeLease.tenantId) : null;
  const maintenanceRequests = getMaintenanceRequestsByPropertyId(property.id);
  const pendingMaintenance = maintenanceRequests.filter(m => m.status !== 'complete');

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
      return `$${(price / 1000).toFixed(0)}K`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      {onBack && (
        <Button variant="ghost" onClick={onBack} className="mb-4">
          ← Back to Properties
        </Button>
      )}

      {/* Property Images */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <img
            src={property.featuredImageUrl || property.imageUrls[0] || ''}
            alt={property.title}
            className={cn(
              'w-full h-96 object-cover rounded-2xl',
              darkMode ? 'border border-slate-700' : 'border border-gray-200'
            )}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {property.imageUrls.slice(1, 5).map((url, index) => (
            <img
              key={index}
              src={url}
              alt={`${property.title} ${index + 2}`}
              className={cn(
                'w-full h-48 object-cover rounded-xl',
                darkMode ? 'border border-slate-700' : 'border border-gray-200'
              )}
            />
          ))}
        </div>
      </div>

      {/* Property Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Title and Basic Info */}
          <Card darkMode={darkMode}>
            <CardHeaderComponent>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitleComponent darkMode={darkMode} className="text-2xl mb-2">
                    {property.title}
                  </CardTitleComponent>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>
                      {property.address.street}, {property.address.city}, {property.address.state} {property.address.zipCode}
                    </span>
                  </div>
                </div>
                <Badge
                  variant={property.status === 'vacant' ? 'default' : 'secondary'}
                  className={cn(
                    property.status === 'occupied' && 'bg-green-500',
                    property.status === 'maintenance' && 'bg-yellow-500'
                  )}
                >
                  {property.status}
                </Badge>
              </div>
            </CardHeaderComponent>
            <CardContentComponent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Bed className={cn('w-5 h-5', darkMode ? 'text-gray-400' : 'text-gray-600')} />
                  <span className={cn(darkMode ? 'text-gray-300' : 'text-gray-700')}>
                    {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className={cn('w-5 h-5', darkMode ? 'text-gray-400' : 'text-gray-600')} />
                  <span className={cn(darkMode ? 'text-gray-300' : 'text-gray-700')}>
                    {property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Square className={cn('w-5 h-5', darkMode ? 'text-gray-400' : 'text-gray-600')} />
                  <span className={cn(darkMode ? 'text-gray-300' : 'text-gray-700')}>
                    {property.size} M²
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Key className={cn('w-5 h-5', darkMode ? 'text-gray-400' : 'text-gray-600')} />
                  <span className={cn(darkMode ? 'text-gray-300' : 'text-gray-700')}>
                    {property.type}
                  </span>
                </div>
              </div>

              <div className={cn('text-base', darkMode ? 'text-gray-300' : 'text-gray-700')}>
                <h3 className={cn('font-semibold mb-2', darkMode ? 'text-white' : 'text-gray-900')}>
                  Description
                </h3>
                <p>{property.description}</p>
              </div>
            </CardContentComponent>
          </Card>

          {/* Features & Amenities */}
          <Card darkMode={darkMode}>
            <CardHeaderComponent>
              <CardTitleComponent darkMode={darkMode}>Features & Amenities</CardTitleComponent>
            </CardHeaderComponent>
            <CardContentComponent>
              <div className="space-y-4">
                <div>
                  <h4 className={cn('font-semibold mb-2', darkMode ? 'text-white' : 'text-gray-900')}>
                    Features
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {property.features.map((feature, index) => (
                      <Badge key={index} variant="outline">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className={cn('font-semibold mb-2', darkMode ? 'text-white' : 'text-gray-900')}>
                    Amenities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((amenity, index) => (
                      <Badge key={index} variant="outline">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContentComponent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pricing */}
          <Card darkMode={darkMode}>
            <CardHeaderComponent>
              <CardTitleComponent darkMode={darkMode}>Pricing</CardTitleComponent>
            </CardHeaderComponent>
            <CardContentComponent>
              <div className="space-y-4">
                {property.listingType === 'rent' && property.rentPrice && (
                  <div>
                    <div className={cn('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>
                      ${property.rentPrice.toLocaleString()}
                      <span className="text-lg font-normal">/month</span>
                    </div>
                    {property.securityDeposit && (
                      <div className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
                        Security Deposit: {formatPrice(property.securityDeposit)}
                      </div>
                    )}
                  </div>
                )}
                {property.listingType === 'buy' && property.purchasePrice && (
                  <div>
                    <div className={cn('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>
                      {formatPrice(property.purchasePrice)}
                    </div>
                  </div>
                )}
                <Button className="w-full" size="lg">
                  {property.listingType === 'rent' ? 'Apply to Rent' : 'Schedule Viewing'}
                </Button>
              </div>
            </CardContentComponent>
          </Card>

          {/* Current Tenant (if occupied) */}
          {tenant && activeLease && (
            <Card darkMode={darkMode}>
              <CardHeaderComponent>
                <CardTitleComponent darkMode={darkMode}>Current Tenant</CardTitleComponent>
              </CardHeaderComponent>
              <CardContentComponent>
                <div className="space-y-2">
                  <div className={cn('font-semibold', darkMode ? 'text-white' : 'text-gray-900')}>
                    {tenant.name.firstName} {tenant.name.lastName}
                  </div>
                  <div className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
                    {tenant.contactInfo.email}
                  </div>
                  <div className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
                    {tenant.contactInfo.phone}
                  </div>
                </div>
              </CardContentComponent>
            </Card>
          )}

          {/* Pending Maintenance */}
          {pendingMaintenance.length > 0 && (
            <Card darkMode={darkMode}>
              <CardHeaderComponent>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-500" />
                  <CardTitleComponent darkMode={darkMode}>Pending Maintenance</CardTitleComponent>
                </div>
              </CardHeaderComponent>
              <CardContentComponent>
                <div className={cn('text-sm', darkMode ? 'text-gray-300' : 'text-gray-700')}>
                  {pendingMaintenance.length} active request{pendingMaintenance.length !== 1 ? 's' : ''}
                </div>
              </CardContentComponent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

