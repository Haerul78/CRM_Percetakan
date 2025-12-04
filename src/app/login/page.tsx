'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/src/lib/supabase'; 
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      alert('Login failed: ' + error.message);
    } else {
      router.push('/dashboard');
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
    <Card className="w-full max-w-sm shadow-md">
      <CardHeader className='text-center mb-4 '>
        <CardTitle className='font-semibold text-gray-900 text-2xl'>Login</CardTitle>
        <CardDescription className='text-gray-600'>Masukan Email dan Password</CardDescription>
      </CardHeader>
    <CardContent>
      {/* Email Input */}
      <div className="mb-4">
            <label className="mb-2 text-gray-900">Email</label>
            <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md  text-gray-900"
            placeholder='Masukan Email'
            required
            />
      </div>

      {/* Password Input */}
      <div className="mb-4">
            <label className="block mb-2 text-gray-900">Password</label>
            <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
            placeholder='Masukan Password'
            required
            />
      </div>

      {/* Login Button */}
      <Button 
        type="submit" 
        onClick={handleLogin} 
        className="w-full bg-blue-500 text-white py-2 px-4 hover:bg-blue-600"
        disabled={loading}
      >
        {loading ? 'Logging in...' : 'Login'}
      </Button>
      
      {/* Sign Up Link */}
      <p className="mt-4 text-center text-gray-600">
        Belum punya akun?{' '}
        <a href="/signup" className="text-blue-500 hover:underline">
          Daftar di sini
        </a>
      </p>
    </CardContent>
  </Card>
  </div>
  )
}

export default LoginPage;