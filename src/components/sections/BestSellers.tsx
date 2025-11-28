'use client';

import React from 'react';
import Link from 'next/link';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export function BestSellers() {
    const { addToCart } = useCart();
    const bestSellers = products.filter((p) => p.popular).slice(0, 4);

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-bold text-bakery-brown mb-2">Best Sellers</h2>
                        <p className="text-bakery-brown/70">Customer favorites you must try.</p>
                    </div>
                    <Link href="/shop">
                        <Button variant="outline">View All</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {bestSellers.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-bakery-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <button
                                    onClick={() => addToCart(product)}
                                    className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg text-bakery-brown hover:bg-bakery-pink hover:text-white transition-colors transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300"
                                >
                                    <ShoppingCart className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-1 mb-2">
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm font-medium text-bakery-brown/60">{product.rating}</span>
                                </div>
                                <Link href={`/product/${product.id}`}>
                                    <h3 className="text-lg font-bold text-bakery-brown mb-1 hover:text-bakery-pink transition-colors">
                                        {product.name}
                                    </h3>
                                </Link>
                                <p className="text-sm text-bakery-brown/60 mb-3 line-clamp-2">{product.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold text-bakery-brown">${product.price.toFixed(2)}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
