'use client';

import React from 'react';
import Link from 'next/link';
import { categories } from '@/lib/data';
import { motion } from 'framer-motion';

export function Categories() {
    return (
        <section className="py-20 bg-bakery-cream">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-bold text-bakery-brown mb-4">Explore Categories</h2>
                    <p className="text-bakery-brown/70 max-w-2xl mx-auto">
                        From fluffy cakes to crispy cookies, we have something for every craving.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={`/shop?category=${category.id}`} className="group block">
                                <div className="relative aspect-square overflow-hidden rounded-full border-4 border-bakery-beige mb-4 shadow-lg group-hover:border-bakery-pink transition-colors">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <h3 className="text-center text-lg font-semibold text-bakery-brown group-hover:text-bakery-pink transition-colors">
                                    {category.name}
                                </h3>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
