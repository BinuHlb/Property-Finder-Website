import React, { useState, useEffect } from 'react';
import { MaintenanceRequest } from '../../data/types';
import { Card, CardHeaderComponent, CardTitleComponent, CardContentComponent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/ui/badge';
import { TextInput, TextareaInput, SelectInput } from '../../components/common/FormField';
import { SelectItem } from '../../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { AlertCircle, CheckCircle, Clock, XCircle, Plus } from 'lucide-react';
import { cn } from '../../components/ui/utils';

interface MaintenanceTrackerProps {
  maintenanceRequests: MaintenanceRequest[];
  darkMode: boolean;
  tenantId?: string;
  propertyId?: string;
  onCreateRequest?: () => void;
}

export const MaintenanceTracker: React.FC<MaintenanceTrackerProps> = ({
  maintenanceRequests: initialRequests,
  darkMode,
  tenantId,
  propertyId,
  onCreateRequest,
}) => {
  // Initialize component state with MOCK_MAINTENANCE
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>(initialRequests);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'other' as MaintenanceRequest['category'],
    priority: 'medium' as MaintenanceRequest['priority'],
  });

  // Update state when initialRequests change
  useEffect(() => {
    setMaintenanceRequests(initialRequests);
  }, [initialRequests]);

  // Handle new request submission
  const handleNewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description) {
      return;
    }

    // Create a new mock object for the request
    const newRequest: MaintenanceRequest = {
      id: `maint-${Date.now()}`, // Use timestamp for unique ID in mock
      propertyId: propertyId || 'prop-001', // Use provided propertyId or default
      tenantId: tenantId,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      priority: formData.priority,
      status: 'new',
      dateSubmitted: new Date().toISOString().split('T')[0], // ISO date string
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Prepend the new request to the existing list in state
    setMaintenanceRequests(prevRequests => [newRequest, ...prevRequests]);

    // Reset form and close dialog
    setFormData({
      title: '',
      description: '',
      category: 'other',
      priority: 'medium',
    });
    setIsDialogOpen(false);

    // Call optional callback
    if (onCreateRequest) {
      onCreateRequest();
    }
  };
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusIcon = (status: MaintenanceRequest['status']) => {
    switch (status) {
      case 'new':
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      case 'in_progress':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'complete':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadgeVariant = (status: MaintenanceRequest['status']) => {
    switch (status) {
      case 'new':
        return 'default';
      case 'in_progress':
        return 'secondary';
      case 'complete':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getPriorityColor = (priority: MaintenanceRequest['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500';
      case 'high':
        return 'bg-orange-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  const sortedRequests = [...maintenanceRequests].sort((a, b) => {
    const statusOrder = { new: 0, in_progress: 1, complete: 2, cancelled: 3 };
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    
    if (statusOrder[a.status] !== statusOrder[b.status]) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={cn('text-2xl font-bold mb-2', darkMode ? 'text-white' : 'text-gray-900')}>
            Maintenance Requests
          </h2>
          <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
            Track and manage your maintenance requests
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create New Request
            </Button>
          </DialogTrigger>
          <DialogContent className={cn(darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white')}>
            <DialogHeader>
              <DialogTitle className={cn(darkMode ? 'text-white' : 'text-gray-900')}>
                Create Maintenance Request
              </DialogTitle>
              <DialogDescription className={cn(darkMode ? 'text-gray-400' : 'text-gray-600')}>
                Submit a new maintenance request for your property
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleNewRequest} className="space-y-4 mt-4">
              <TextInput
                label="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Leaky Faucet in Kitchen"
                required
                darkMode={darkMode}
              />

              <TextareaInput
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the issue in detail..."
                rows={4}
                required
                darkMode={darkMode}
              />

              <SelectInput
                label="Category"
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value as MaintenanceRequest['category'] })}
                placeholder="Select category"
                darkMode={darkMode}
              >
                <SelectItem value="plumbing">Plumbing</SelectItem>
                <SelectItem value="electrical">Electrical</SelectItem>
                <SelectItem value="hvac">HVAC</SelectItem>
                <SelectItem value="appliance">Appliance</SelectItem>
                <SelectItem value="structural">Structural</SelectItem>
                <SelectItem value="pest_control">Pest Control</SelectItem>
                <SelectItem value="cleaning">Cleaning</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectInput>

              <SelectInput
                label="Priority"
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as MaintenanceRequest['priority'] })}
                placeholder="Select priority"
                darkMode={darkMode}
              >
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectInput>

              <div className="flex gap-2 justify-end pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Submit Request
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card darkMode={darkMode}>
          <CardContentComponent className="pt-6">
            <div className="text-center">
              <p className={cn('text-2xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>
                {maintenanceRequests.filter(m => m.status === 'new').length}
              </p>
              <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>New</p>
            </div>
          </CardContentComponent>
        </Card>
        <Card darkMode={darkMode}>
          <CardContentComponent className="pt-6">
            <div className="text-center">
              <p className={cn('text-2xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>
                {maintenanceRequests.filter(m => m.status === 'in_progress').length}
              </p>
              <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>In Progress</p>
            </div>
          </CardContentComponent>
        </Card>
        <Card darkMode={darkMode}>
          <CardContentComponent className="pt-6">
            <div className="text-center">
              <p className={cn('text-2xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>
                {maintenanceRequests.filter(m => m.status === 'complete').length}
              </p>
              <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>Complete</p>
            </div>
          </CardContentComponent>
        </Card>
        <Card darkMode={darkMode}>
          <CardContentComponent className="pt-6">
            <div className="text-center">
              <p className={cn('text-2xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>
                {maintenanceRequests.length}
              </p>
              <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>Total</p>
            </div>
          </CardContentComponent>
        </Card>
      </div>

      {/* Requests List */}
      {sortedRequests.length === 0 ? (
        <Card darkMode={darkMode}>
          <CardContentComponent className="py-12 text-center">
            <AlertCircle className={cn('w-12 h-12 mx-auto mb-4', darkMode ? 'text-gray-600' : 'text-gray-400')} />
            <p className={cn('text-lg font-semibold mb-2', darkMode ? 'text-white' : 'text-gray-900')}>
              No Maintenance Requests
            </p>
            <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
              {onCreateRequest ? 'Create your first maintenance request' : 'No maintenance requests found'}
            </p>
          </CardContentComponent>
        </Card>
      ) : (
        <div className="space-y-4">
          {sortedRequests.map((request) => (
            <Card key={request.id} darkMode={darkMode}>
              <CardHeaderComponent>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {getStatusIcon(request.status)}
                    <div>
                      <CardTitleComponent darkMode={darkMode} className="mb-1">
                        {request.title}
                      </CardTitleComponent>
                      <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
                        Submitted {formatDate(request.dateSubmitted)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(request.priority)}>
                      {request.priority}
                    </Badge>
                    <Badge variant={getStatusBadgeVariant(request.status)}>
                      {request.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              </CardHeaderComponent>
              <CardContentComponent>
                <div className="space-y-3">
                  <div>
                    <p className={cn('text-sm font-semibold mb-1', darkMode ? 'text-gray-300' : 'text-gray-700')}>
                      Description
                    </p>
                    <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
                      {request.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className={cn('font-semibold', darkMode ? 'text-gray-300' : 'text-gray-700')}>
                        Category:
                      </span>{' '}
                      <span className={cn(darkMode ? 'text-gray-400' : 'text-gray-600')}>
                        {request.category.replace('_', ' ')}
                      </span>
                    </div>
                    {request.vendorName && (
                      <div>
                        <span className={cn('font-semibold', darkMode ? 'text-gray-300' : 'text-gray-700')}>
                          Vendor:
                        </span>{' '}
                        <span className={cn(darkMode ? 'text-gray-400' : 'text-gray-600')}>
                          {request.vendorName}
                        </span>
                      </div>
                    )}
                    {request.estimatedCost && (
                      <div>
                        <span className={cn('font-semibold', darkMode ? 'text-gray-300' : 'text-gray-700')}>
                          Estimated Cost:
                        </span>{' '}
                        <span className={cn(darkMode ? 'text-gray-400' : 'text-gray-600')}>
                          ${request.estimatedCost}
                        </span>
                      </div>
                    )}
                  </div>
                  {request.dateCompleted && (
                    <div className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
                      Completed on {formatDate(request.dateCompleted)}
                    </div>
                  )}
                </div>
              </CardContentComponent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

