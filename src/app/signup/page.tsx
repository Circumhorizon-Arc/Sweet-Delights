'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email);
        router.push('/');
    };

    return (
        <div className="container mx-auto px-4 py-20 flex items-center justify-center min-h-[60vh]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-bakery-beige"
            >
                <h1 className="text-3xl font-bold text-bakery-brown mb-6 text-center">Create Account</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-bakery-brown">Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-bakery-brown">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-bakery-brown">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink"
                            placeholder="••••••••"
                        />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                        Sign Up
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-bakery-brown/60">
                    Already have an account?{' '}
                    <Link href="/login" className="text-bakery-pink hover:underline font-medium">
                        Log in
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
