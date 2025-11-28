'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();
    };

    if (isSuccess) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-bakery-beige"
                >
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-bakery-brown mb-4">Order Confirmed!</h1>
                    <p className="text-bakery-brown/60 mb-8">
                        Thank you for your order. We'll send you a confirmation email shortly.
                    </p>
                    <Button href="/">Back to Home</Button>
                </motion.div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-2xl font-bold text-bakery-brown mb-4">Your Cart is Empty</h1>
                <Button href="/shop">Start Shopping</Button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-bakery-brown mb-8">Checkout</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Checkout Form */}
                <div className="flex-1">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Contact Info */}
                        <section className="bg-white p-6 rounded-2xl border border-bakery-beige shadow-sm">
                            <h2 className="text-xl font-bold text-bakery-brown mb-6">Contact Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-bakery-brown">First Name</label>
                                    <input required className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-bakery-brown">Last Name</label>
                                    <input required className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-bakery-brown">Email</label>
                                    <input required type="email" className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                </div>
                            </div>
                        </section>

                        {/* Shipping Info */}
                        <section className="bg-white p-6 rounded-2xl border border-bakery-beige shadow-sm">
                            <h2 className="text-xl font-bold text-bakery-brown mb-6">Shipping Address</h2>
                            <div className="grid grid-cols-1 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-bakery-brown">Address</label>
                                    <input required className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-bakery-brown">City</label>
                                        <input required className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-bakery-brown">Postal Code</label>
                                        <input required className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Payment Info */}
                        <section className="bg-white p-6 rounded-2xl border border-bakery-beige shadow-sm">
                            <h2 className="text-xl font-bold text-bakery-brown mb-6">Payment Details</h2>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-bakery-brown">Card Number</label>
                                    <input required placeholder="0000 0000 0000 0000" className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-bakery-brown">Expiry Date</label>
                                        <input required placeholder="MM/YY" className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-bakery-brown">CVC</label>
                                        <input required placeholder="123" className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Button
                            type="submit"
                            size="lg"
                            className="w-full text-lg"
                            disabled={isProcessing}
                        >
                            {isProcessing ? 'Processing...' : `Pay $${totalPrice.toFixed(2)}`}
                        </Button>
                    </form>
                </div>

                {/* Order Summary Sidebar */}
                <div className="w-full lg:w-96">
                    <div className="bg-bakery-cream p-6 rounded-2xl border border-bakery-beige sticky top-24">
                        <h2 className="text-xl font-bold text-bakery-brown mb-6">Your Order</h2>
                        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-3">
                                    <div className="w-16 h-16 bg-white rounded-lg overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-bakery-brown text-sm">{item.name}</h4>
                                        <p className="text-xs text-bakery-brown/60">Qty: {item.quantity}</p>
                                        <p className="text-sm font-bold text-bakery-brown">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-bakery-beige/50 pt-4 space-y-2">
                            <div className="flex justify-between text-bakery-brown/80">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-bakery-brown/80">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="border-t border-bakery-beige/50 pt-2 flex justify-between font-bold text-lg text-bakery-brown">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
