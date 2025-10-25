import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Heart } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = await login(email, password);
    if (!success) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl bg-white">
          <CardHeader className="space-y-2 pb-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-slate-900 rounded-xl">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-slate-900">Hospital Management System</CardTitle>
            <CardDescription className="text-slate-600">
              Sign in to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-slate-700">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 rounded-lg border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-slate-700">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 rounded-lg border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                  required
                />
              </div>
              {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                  {error}
                </div>
              )}
              <Button type="submit" className="w-full h-11 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
            
            <div className="mt-6 space-y-3">
              <div className="text-center text-xs text-slate-500">
                Demo credentials
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2 bg-slate-50 rounded border">
                  <span className="font-medium">Admin:</span> admin@hospital.com
                </div>
                <div className="p-2 bg-slate-50 rounded border">
                  <span className="font-medium">Doctor:</span> sarah.johnson@hospital.com
                </div>
                <div className="p-2 bg-slate-50 rounded border">
                  <span className="font-medium">Nurse:</span> emily.chen@hospital.com
                </div>
                <div className="p-2 bg-slate-50 rounded border">
                  <span className="font-medium">Receptionist:</span> mike.wilson@hospital.com
                </div>
                <div className="p-2 bg-slate-50 rounded border">
                  <span className="font-medium">Lab Tech:</span> lisa.brown@hospital.com
                </div>
                <div className="text-center text-xs text-slate-600 mt-2">
                  Password: <span className="font-medium">password</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
