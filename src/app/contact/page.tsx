'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-5xl mx-auto"
            >
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-bakery-brown mb-6">Get in Touch</h1>
                    <p className="text-xl text-bakery-brown/80">
                        Have a question or want to place a custom order? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-bakery-beige">
                        <h2 className="text-2xl font-bold text-bakery-brown mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-bakery-brown">Name</label>
                                    <input className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-bakery-brown">Email</label>
                                    <input type="email" className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-bakery-brown">Subject</label>
                                <input className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-bakery-brown">Message</label>
                                <textarea rows={5} className="w-full px-4 py-2 rounded-lg border border-bakery-beige focus:outline-none focus:border-bakery-pink" />
                            </div>
                            <Button size="lg" className="w-full">Send Message</Button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-bakery-cream p-6 rounded-2xl border border-bakery-beige">
                                <MapPin className="h-8 w-8 text-bakery-pink mb-4" />
                                <h3 className="font-bold text-bakery-brown mb-2">Visit Us</h3>
                                <p className="text-bakery-brown/80 text-sm">
                                    123 Baker Street<br />
                                    Sweet City, SC 12345
                                </p>
                            </div>
                            <div className="bg-bakery-cream p-6 rounded-2xl border border-bakery-beige">
                                <Phone className="h-8 w-8 text-bakery-pink mb-4" />
                                <h3 className="font-bold text-bakery-brown mb-2">Call Us</h3>
                                <p className="text-bakery-brown/80 text-sm">
                                    (555) 123-4567<br />
                                    (555) 987-6543
                                </p>
                            </div>
                            <div className="bg-bakery-cream p-6 rounded-2xl border border-bakery-beige">
                                <Mail className="h-8 w-8 text-bakery-pink mb-4" />
                                <h3 className="font-bold text-bakery-brown mb-2">Email Us</h3>
                                <p className="text-bakery-brown/80 text-sm">
                                    hello@sweetdelights.com<br />
                                    orders@sweetdelights.com
                                </p>
                            </div>
                            <div className="bg-bakery-cream p-6 rounded-2xl border border-bakery-beige">
                                <Clock className="h-8 w-8 text-bakery-pink mb-4" />
                                <h3 className="font-bold text-bakery-brown mb-2">Opening Hours</h3>
                                <p className="text-bakery-brown/80 text-sm">
                                    Mon-Fri: 7am - 8pm<br />
                                    Sat-Sun: 8am - 6pm
                                </p>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-gray-200 rounded-2xl h-64 w-full flex items-center justify-center text-gray-400">
                            Map Integration Placeholder
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
