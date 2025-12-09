import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PropertyDetail } from '../features/properties/PropertyDetail';
import { DashboardLayout } from '../features/common/DashboardLayout';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { getPropertyById } from '../data/mockData';
import { Property } from '../data/types';

export const PropertyDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperty = async () => {
      setIsLoading(true);
      setError(null);

      // Simulate API call with setTimeout
      setTimeout(() => {
        try {
          if (!id) {
            setError('Property ID is required');
            setIsLoading(false);
            return;
          }

          // Convert ID format if needed (handle both "prop-001" and "001")
          const propertyId = id.startsWith('prop-') ? id : `prop-${id}`;
          const foundProperty = getPropertyById(propertyId);

          if (!foundProperty) {
            setError(`Property with ID "${id}" not found`);
            setIsLoading(false);
            return;
          }

          setProperty(foundProperty);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to load property');
        } finally {
          setIsLoading(false);
        }
      }, 500); // Simulate network delay
    };

    fetchProperty();
  }, [id]);

  const handleRetry = () => {
    setError(null);
    setIsLoading(true);
    // Retry fetching
    setTimeout(() => {
      if (id) {
        const propertyId = id.startsWith('prop-') ? id : `prop-${id}`;
        const foundProperty = getPropertyById(propertyId);
        if (foundProperty) {
          setProperty(foundProperty);
          setError(null);
        } else {
          setError(`Property with ID "${id}" not found`);
        }
      }
      setIsLoading(false);
    }, 500);
  };

  if (isLoading) {
    return (
      <DashboardLayout title="Loading Property...">
        <div className="py-20">
          <LoadingSpinner size="lg" text="Loading property details..." />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Error">
        <ErrorState
          title="Property Not Found"
          message={error}
          onRetry={handleRetry}
        />
      </DashboardLayout>
    );
  }

  if (!property) {
    return (
      <DashboardLayout title="Property Not Found">
        <ErrorState
          title="Property Not Found"
          message="The property you're looking for doesn't exist."
          onRetry={() => navigate('/')}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Property Details">
      <PropertyDetail
        property={property}
        onBack={() => navigate(-1)}
      />
    </DashboardLayout>
  );
};
