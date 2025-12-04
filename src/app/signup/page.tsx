'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/src/lib/supabase'; 

const SignUpPage = () => {
    const router = useRouter();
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
            router.push('/login'); // Ganti dengan rute yang diinginkan setelah sign up
        }
    };

    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form
        onSubmit={handleSignUp}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
        >
        <h2 className="text-2xl font-semibold mb-8 text-center text-black">Sign Up</h2>
        <div className="mb-4">
            <label className="block mb-2 text-gray-900">Email</label>
            <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded text-gray-900"
            placeholder='Masukan email'
            required
            />
        </div>
        <div className="mb-6">
            <label className="block mb-2 text-gray-900">Password</label>
            <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded text-gray-900"
            placeholder='Masukan password'
            required
            />
        </div>
        <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            disabled={loading}
        >
            {loading ? 'Signing up...' : 'Sign Up'}
        </button>
        </form>
    </div>
    );
}

export default SignUpPage;