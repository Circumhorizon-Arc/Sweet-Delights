'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export function Hero() {
    return (
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-bakery-cream">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2000&auto=format&fit=crop"
                    alt="Bakery Background"
                    className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        Baked with <span className="text-bakery-pink">Love</span> & Passion
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
                        Experience the taste of premium handcrafted pastries, cakes, and artisan breads delivered fresh to your door.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link href="/shop">
                            <Button size="lg" className="w-full md:w-auto text-lg">
                                Shop Now
                            </Button>
                        </Link>
                        <Link href="/about">
                            <Button variant="outline" size="lg" className="w-full md:w-auto text-lg border-white text-white hover:bg-white hover:text-bakery-brown">
                                Our Story
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
