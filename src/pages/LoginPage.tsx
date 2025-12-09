import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Shield, Building2, User, AlertCircle, Moon, Sun } from 'lucide-react';
import { cn } from '../components/ui/utils';

interface LoginPageProps {
  onLogin?: (userType: 'manager' | 'tenant', userId: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLogin,
}) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'manager' | 'tenant'>('tenant');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Simple Mock Auth Logic
  const handleLogin = (username: string, password: string) => {
    setIsLoading(true);
    setError('');

    // Simple validation
    if (!username || !password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // Simulate API call delay
    setTimeout(() => {
      if (username === 'manager' && password === '123') {
        // Use AuthContext login
        login('manager', 'pm-001');
        // Also call onLogin prop if provided (for backward compatibility)
        if (onLogin) {
          onLogin('manager', 'pm-001');
        }
        // Navigation will happen after state update
        setTimeout(() => navigate('/manager/dashboard'), 100);
      } else if (username === 'tenant' && password === '456') {
        // Use AuthContext login
        login('tenant', 'tenant-001');
        // Also call onLogin prop if provided (for backward compatibility)
        if (onLogin) {
          onLogin('tenant', 'tenant-001');
        }
        // Navigation will happen after state update
        setTimeout(() => navigate('/tenant/dashboard'), 100);
      } else {
        // Show error message
        setError('Invalid username or password. Please try again.');
        setIsLoading(false);
      }
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLogin(username, password);
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex items-center justify-center">
        <div className="w-full max-w-lg relative">
      {/* Theme Toggle */}
          <div className="flex justify-end mb-4">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
          </div>

          <Card className="shadow-xl border bg-card">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-primary">
                <Shield className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
            <CardTitle className="text-2xl mb-2">Welcome Back</CardTitle>
            <CardDescription>Sign in to your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* User Type Selection */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant={userType === 'tenant' ? 'default' : 'outline'}
                  onClick={() => setUserType('tenant')}
                  className="flex items-center justify-center gap-2 h-auto py-3"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">Tenant</span>
                </Button>
                <Button
                  type="button"
                  variant={userType === 'manager' ? 'default' : 'outline'}
                  onClick={() => setUserType('manager')}
                  className="flex items-center justify-center gap-2 h-auto py-3"
                >
                  <Building2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Manager</span>
                </Button>
              </div>

              {/* Username Input */}
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Loading...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>

              <div className="text-center">
                <Button
                  type="button"
                  variant="link"
                  onClick={(e) => {
                    e.preventDefault();
                    // TODO: Implement forgot password flow
                  }}
                >
                  Forgot password?
                </Button>
              </div>
            </form>

            <div className="mt-6 p-4 rounded-lg border bg-muted text-xs">
              <p className="font-semibold mb-2 text-foreground">Demo Credentials:</p>
              <div className="space-y-1.5 text-muted-foreground">
                <p>
                  <strong>Manager:</strong> username:{' '}
                  <code className="px-1.5 py-0.5 rounded font-mono text-xs bg-background text-foreground">
                    manager
                  </code>
                  , password:{' '}
                  <code className="px-1.5 py-0.5 rounded font-mono text-xs bg-background text-foreground">
                    123
                  </code>
                </p>
                <p>
                  <strong>Tenant:</strong> username:{' '}
                  <code className="px-1.5 py-0.5 rounded font-mono text-xs bg-background text-foreground">
                    tenant
                  </code>
                  , password:{' '}
                  <code className="px-1.5 py-0.5 rounded font-mono text-xs bg-background text-foreground">
                    456
                  </code>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  );
};

