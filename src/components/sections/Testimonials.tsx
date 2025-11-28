'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Food Blogger',
        content: "The best bakery in town! Their croissants are flaky perfection and the strawberry cake is to die for. Highly recommended!",
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'Regular Customer',
        content: "I order from Sweet Delights for every family occasion. The quality is consistent and the flavors are always amazing.",
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
    {
        id: 3,
        name: 'Emily Davis',
        role: 'Event Planner',
        content: "Their custom cakes are not only beautiful but delicious. They make my job easier by always delivering on time and exceeding expectations.",
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
    },
];

export function Testimonials() {
    return (
        <section className="py-20 bg-bakery-cream">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-bakery-brown mb-4">What Our Customers Say</h2>
                    <p className="text-bakery-brown/70 max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what our happy customers have to say.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-sm relative"
                        >
                            <Quote className="absolute top-8 right-8 h-8 w-8 text-bakery-pink/20" />
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-bakery-brown/80 mb-6 italic">"{testimonial.content}"</p>
                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="font-bold text-bakery-brown">{testimonial.name}</h4>
                                    <p className="text-sm text-bakery-brown/60">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
