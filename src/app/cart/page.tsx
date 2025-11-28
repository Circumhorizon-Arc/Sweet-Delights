'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CartPage() {
    const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-3xl font-bold text-bakery-brown mb-4">Your Cart is Empty</h1>
                <p className="text-bakery-brown/60 mb-8">Looks like you haven't added any sweet treats yet.</p>
                <Button href="/shop" size="lg">Start Shopping</Button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-bakery-brown mb-8">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Cart Items */}
                <div className="flex-1 space-y-6">
                    {items.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="flex gap-4 p-4 bg-white rounded-xl border border-bakery-beige/50 shadow-sm"
                        >
                            <div className="w-24 h-24 flex-shrink-0 bg-bakery-cream rounded-lg overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="flex-1 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-bakery-brown">{item.name}</h3>
                                        <p className="text-sm text-bakery-brown/60">${item.price.toFixed(2)}</p>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-bakery-brown/40 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-3 bg-bakery-cream rounded-full p-1 border border-bakery-beige">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1 hover:bg-white rounded-full transition-colors disabled:opacity-50"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus className="h-3 w-3" />
                                        </button>
                                        <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 hover:bg-white rounded-full transition-colors"
                                        >
                                            <Plus className="h-3 w-3" />
                                        </button>
                                    </div>
                                    <p className="font-bold text-bakery-brown">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="w-full lg:w-96">
                    <div className="bg-white p-6 rounded-2xl border border-bakery-beige shadow-sm sticky top-24">
                        <h2 className="text-xl font-bold text-bakery-brown mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-bakery-brown/80">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-bakery-brown/80">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="border-t border-bakery-beige pt-4 flex justify-between font-bold text-lg text-bakery-brown">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                        </div>

                        <Button href="/checkout" size="lg" className="w-full">
                            Proceed to Checkout
                            <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
