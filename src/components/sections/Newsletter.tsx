'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export function Newsletter() {
    return (
        <section className="py-20 bg-bakery-brown text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <h2 className="text-4xl font-bold mb-4">Join Our Sweet Community</h2>
                    <p className="text-bakery-beige/80 mb-8 text-lg">
                        Subscribe to our newsletter and get 10% off your first order, plus exclusive offers and baking tips.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-bakery-pink focus:bg-white/20 transition-colors"
                        />
                        <Button size="lg" className="bg-bakery-pink hover:bg-bakery-pink-hover text-bakery-brown">
                            Subscribe
                        </Button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
