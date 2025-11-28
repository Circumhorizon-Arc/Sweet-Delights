'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
            >
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-bakery-brown mb-6">Our Story</h1>
                    <p className="text-xl text-bakery-brown/80 leading-relaxed">
                        Sweet Delights began with a simple passion: to create the most delicious, handcrafted pastries using only the finest ingredients.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                        <img
                            src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000&auto=format&fit=crop"
                            alt="Baking in progress"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-bakery-brown">Baked with Love</h2>
                        <p className="text-bakery-brown/80 leading-relaxed">
                            Founded in 2010, our bakery has grown from a small home kitchen to a beloved local institution. We believe that baking is an art form, and every cake, cookie, and croissant we make is a masterpiece.
                        </p>
                        <p className="text-bakery-brown/80 leading-relaxed">
                            Our team of expert bakers wakes up before dawn every day to ensure that you get the freshest treats possible. We source our flour from local mills, our dairy from happy cows, and our fruits from organic farms.
                        </p>
                    </div>
                </div>

                <div className="bg-bakery-cream rounded-3xl p-12 text-center mb-20">
                    <h2 className="text-3xl font-bold text-bakery-brown mb-8">Our Mission</h2>
                    <p className="text-xl text-bakery-brown/80 max-w-2xl mx-auto italic">
                        "To bring joy to our community through the magic of freshly baked goods, creating memories one bite at a time."
                    </p>
                </div>

                <div>
                    <h2 className="text-3xl font-bold text-bakery-brown mb-12 text-center">Meet the Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Elena Rodriguez', role: 'Head Baker', image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=400&auto=format&fit=crop' },
                            { name: 'Marc Dubois', role: 'Pastry Chef', image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=400&auto=format&fit=crop' },
                            { name: 'Sarah Jenkins', role: 'Cake Decorator', image: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?q=80&w=400&auto=format&fit=crop' },
                        ].map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 border-4 border-bakery-beige">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-bakery-brown">{member.name}</h3>
                                <p className="text-bakery-pink font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
