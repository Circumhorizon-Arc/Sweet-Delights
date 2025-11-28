'use client';

import React from 'react';
import { categories } from '@/lib/data';
import { Button } from '@/components/ui/Button';

interface FiltersProps {
    selectedCategory: string | null;
    onSelectCategory: (category: string | null) => void;
}

export function Filters({ selectedCategory, onSelectCategory }: FiltersProps) {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-bold text-bakery-brown mb-4">Categories</h3>
                <div className="flex flex-col gap-2">
                    <Button
                        variant={selectedCategory === null ? 'primary' : 'ghost'}
                        className="justify-start"
                        onClick={() => onSelectCategory(null)}
                    >
                        All Products
                    </Button>
                    {categories.map((category) => (
                        <Button
                            key={category.id}
                            variant={selectedCategory === category.id ? 'primary' : 'ghost'}
                            className="justify-start"
                            onClick={() => onSelectCategory(category.id)}
                        >
                            {category.name}
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
}
