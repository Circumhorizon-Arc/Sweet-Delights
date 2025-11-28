'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-bakery-beige/20"
        >
            <div className="relative aspect-square overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/50 to-transparent">
                    <Button
                        onClick={() => addToCart(product)}
                        className="w-full bg-white text-bakery-brown hover:bg-bakery-pink hover:text-white"
                    >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                    </Button>
                </div>
            </div>
            <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-bakery-brown/60">{product.rating}</span>
                    <span className="text-xs text-bakery-brown/40 ml-1">({product.reviews})</span>
                </div>
                <Link href={`/product/${product.id}`}>
                    <h3 className="text-lg font-bold text-bakery-brown mb-1 hover:text-bakery-pink transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                </Link>
                <p className="text-sm text-bakery-brown/60 mb-3 line-clamp-2 h-10">{product.description}</p>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-bakery-brown">${product.price.toFixed(2)}</span>
                </div>
            </div>
        </motion.div>
    );
}
