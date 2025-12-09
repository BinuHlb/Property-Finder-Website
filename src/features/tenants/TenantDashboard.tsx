import React from 'react';
import { Tenant } from '../../data/types';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { DollarSign, Home, AlertCircle } from 'lucide-react';
import { getPropertyById, getLeasesByTenantId, getPaymentsByLeaseId } from '../../data/mockData';

interface TenantDashboardProps {
  tenant: Tenant;
}

export const TenantDashboard: React.FC<TenantDashboardProps> = ({
  tenant,
}) => {
  const property = tenant.currentPropertyId ? getPropertyById(tenant.currentPropertyId) : null;
  const leases = getLeasesByTenantId(tenant.id);
  const activeLease = leases.find(l => l.status === 'active');
  const payments = activeLease ? getPaymentsByLeaseId(activeLease.id) : [];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getPaymentStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'paid':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'overdue':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6 pb-6">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Current Property
                </p>
                <p className="text-2xl font-bold text-foreground truncate">
                  {property ? property.title : 'None'}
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
                  Monthly Rent
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {activeLease ? formatCurrency(activeLease.monthlyRent) : 'N/A'}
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
                  Outstanding Balance
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {formatCurrency(tenant.outstandingBalance || 0)}
                </p>
              </div>
              <div className="ml-4 flex-shrink-0">
                <AlertCircle className="w-8 h-8 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Lease Information and Payment History */}
        <div className="lg:col-span-2 space-y-6">
          {/* Lease Information */}
          {activeLease && (
            <Card>
              <CardHeader>
                <CardTitle>Lease Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      Lease Start Date
                    </p>
                    <p className="text-base font-semibold text-foreground">
                      {formatDate(activeLease.leaseStartDate)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      Lease End Date
                    </p>
                    <p className="text-base font-semibold text-foreground">
                      {formatDate(activeLease.leaseEndDate)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      Monthly Rent
                    </p>
                    <p className="text-base font-semibold text-foreground">
                      {formatCurrency(activeLease.monthlyRent)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      Security Deposit
                    </p>
                    <p className="text-base font-semibold text-foreground">
                      {formatCurrency(activeLease.securityDeposit)}
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t">
                  <Badge variant={activeLease.status === 'active' ? 'default' : 'secondary'}>
                    {activeLease.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment History */}
          {payments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="px-4">Date</TableHead>
                      <TableHead className="px-4">Amount</TableHead>
                      <TableHead className="px-4">Status</TableHead>
                      <TableHead className="px-4">Method</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="px-4 font-medium">
                          {payment.paidDate ? formatDate(payment.paidDate) : formatDate(payment.dueDate)}
                        </TableCell>
                        <TableCell className="px-4 font-medium">
                          {formatCurrency(payment.amount)}
                        </TableCell>
                        <TableCell className="px-4">
                          <Badge variant={getPaymentStatusVariant(payment.status)}>
                            {payment.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-4 text-muted-foreground">
                          {payment.paymentMethod || 'N/A'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Contact Information */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Email
                  </p>
                  <p className="text-base text-foreground break-words">
                    {tenant.contactInfo.email}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Phone
                  </p>
                  <p className="text-base text-foreground">
                    {tenant.contactInfo.phone}
                  </p>
                </div>
                {tenant.emergencyContact && (
                  <div className="space-y-1 pt-6 border-t">
                    <p className="text-sm font-medium text-muted-foreground">
                      Emergency Contact
                    </p>
                    <p className="text-base text-foreground">
                      {tenant.emergencyContact.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {tenant.emergencyContact.relationship} - {tenant.emergencyContact.phone}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

