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


const SignUpPage = () => {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [namaLengkap, setNamaLengkap] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { error } = await supabase.auth.signUp({ email, password });
        setLoading(false);
        if (error) {
            alert('Sign Up failed: ' + error.message);
        } else {
            router.push('/login'); 
        }
    };

    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Card className='w-full max-w-sm shadow-md'>
            <CardHeader className='text-center mb-4'>
                <CardTitle className='text-2xl font-semibold'>Sign Up</CardTitle>
                <CardDescription>Masukan informasi untuk membuat akun</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSignUp} className="space-y-4">
                    {/* Username Input */}
                    <div>
                        <label className="block mb-2 text-gray-900">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder='Masukan Username'
                            required
                        />
                    </div>

                    {/* Nama Lengkap Input */}
                    <div>
                        <label className="block mb-2 text-gray-900">Nama Lengkap</label>
                        <input
                            type="text"
                            value={namaLengkap}
                            onChange={(e) => setNamaLengkap(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder='Masukan Nama Lengkap'
                            required
                        />
                    </div>

                    {/* Email Input */}
                    <div>
                        <label className="block mb-2 text-gray-900">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder='Masukan Email'
                            required
                        />
                    </div>

                    {/* Password Input */}
                    <div>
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

                    {/* Sign Up Button */}
                    <Button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 text-white py-2 px-4 hover:bg-blue-600"
                    >
                        {loading ? 'Signing Up...' : 'Sign Up'}
                    </Button>
                    
                    <p>
                        Sudah punya akun?{' '}
                        <a href="/login" className="text-blue-500 hover:underline">
                            Masuk di sini
                        </a>
                    </p>
                </form>
            </CardContent>
        </Card>
    </div>
    );
}

export default SignUpPage;