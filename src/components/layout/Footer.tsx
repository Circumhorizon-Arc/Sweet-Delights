import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-bakery-brown text-bakery-cream py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">
                            Sweet<span className="text-bakery-pink">Delights</span>
                        </h3>
                        <p className="text-bakery-beige/80 text-sm">
                            Crafting moments of joy with every bite. Freshly baked with love and premium ingredients.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="hover:text-bakery-pink transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-bakery-pink transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-bakery-pink transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-bakery-pink">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-bakery-beige/80">
                            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="/shop" className="hover:text-white transition-colors">Shop</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-bakery-pink">Categories</h4>
                        <ul className="space-y-2 text-sm text-bakery-beige/80">
                            <li><Link href="/shop?category=cakes" className="hover:text-white transition-colors">Cakes</Link></li>
                            <li><Link href="/shop?category=cupcakes" className="hover:text-white transition-colors">Cupcakes</Link></li>
                            <li><Link href="/shop?category=pastries" className="hover:text-white transition-colors">Pastries</Link></li>
                            <li><Link href="/shop?category=bread" className="hover:text-white transition-colors">Bread</Link></li>
                            <li><Link href="/shop?category=cookies" className="hover:text-white transition-colors">Cookies</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-semibold mb-4 text-bakery-pink">Newsletter</h4>
                        <p className="text-sm text-bakery-beige/80 mb-4">
                            Subscribe to get special offers and updates.
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 px-3 py-2 rounded bg-bakery-cream/10 border border-bakery-beige/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-bakery-pink"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-bakery-pink text-bakery-brown rounded text-sm font-medium hover:bg-bakery-pink-hover transition-colors"
                            >
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-bakery-beige/10 text-center text-sm text-bakery-beige/60">
                    <p>&copy; {new Date().getFullYear()} Sweet Delights Bakery. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
