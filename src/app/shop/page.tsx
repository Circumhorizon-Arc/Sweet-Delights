'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/shop/ProductCard';
import { Filters } from '@/components/shop/Filters';
import { motion } from 'framer-motion';

function ShopContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const categoryParam = searchParams.get('category');

    const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);

    // Sync state with URL changes (e.g., when clicking footer links)
    useEffect(() => {
        setSelectedCategory(categoryParam);
    }, [categoryParam]);

    const handleSelectCategory = (category: string | null) => {
        setSelectedCategory(category);
        if (category) {
            router.push(`/shop?category=${category}`);
        } else {
            router.push('/shop');
        }
    };

    const filteredProducts = useMemo(() => {
        if (!selectedCategory) return products;
        return products.filter((product) => product.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <Filters
                        selectedCategory={selectedCategory}
                        onSelectCategory={handleSelectCategory}
                    />
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-bakery-brown mb-2">
                            {selectedCategory
                                ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)
                                : 'All Products'}
                        </h1>
                        <p className="text-bakery-brown/60">
                            Showing {filteredProducts.length} results
                        </p>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-xl text-bakery-brown/60">No products found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="container mx-auto px-4 py-12">Loading...</div>}>
            <ShopContent />
        </Suspense>
    );
}
