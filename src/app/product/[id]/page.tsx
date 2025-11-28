'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { products } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Star, Minus, Plus, ArrowLeft, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/shop/ProductCard';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const product = products.find((p) => p.id === id);
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
                <Link href="/shop">
                    <Button>Back to Shop</Button>
                </Link>
            </div>
        );
    }

    const relatedProducts = products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const handleQuantityChange = (delta: number) => {
        setQuantity((prev) => Math.max(1, prev + delta));
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <Link href="/shop" className="inline-flex items-center text-bakery-brown/60 hover:text-bakery-brown mb-8 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Shop
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                {/* Product Image */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-bakery-beige/20"
                >
                    <div className="aspect-square relative">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Badge variant="secondary" className="uppercase tracking-wider">
                                {product.category}
                            </Badge>
                            {product.popular && (
                                <Badge className="bg-yellow-400 text-yellow-900 border-none">
                                    Best Seller
                                </Badge>
                            )}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-bakery-brown mb-4">
                            {product.name}
                        </h1>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'
                                            }`}
                                    />
                                ))}
                            </div>
                            <span className="text-bakery-brown/60">
                                {product.rating} ({product.reviews} reviews)
                            </span>
                        </div>
                        <p className="text-xl text-bakery-brown/80 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    <div className="border-t border-b border-bakery-beige py-6 space-y-4">
                        <h3 className="font-semibold text-bakery-brown">Ingredients:</h3>
                        <div className="flex flex-wrap gap-2">
                            {product.ingredients?.map((ingredient) => (
                                <span
                                    key={ingredient}
                                    className="px-3 py-1 bg-bakery-cream rounded-full text-sm text-bakery-brown/80 border border-bakery-beige"
                                >
                                    {ingredient}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-bakery-brown">
                            ${(product.price * quantity).toFixed(2)}
                        </span>
                        <div className="flex items-center gap-4 bg-bakery-cream rounded-full p-1 border border-bakery-beige">
                            <button
                                onClick={() => handleQuantityChange(-1)}
                                className="p-2 hover:bg-white rounded-full transition-colors disabled:opacity-50"
                                disabled={quantity <= 1}
                            >
                                <Minus className="h-4 w-4" />
                            </button>
                            <span className="font-semibold w-8 text-center">{quantity}</span>
                            <button
                                onClick={() => handleQuantityChange(1)}
                                className="p-2 hover:bg-white rounded-full transition-colors"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    <Button
                        size="lg"
                        className="w-full text-lg h-14"
                        onClick={() => addToCart(product, quantity)}
                    >
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        Add to Cart
                    </Button>
                </motion.div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="border-t border-bakery-beige pt-12">
                    <h2 className="text-2xl font-bold text-bakery-brown mb-8">You May Also Like</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
