interface Category {
    name: string;
    slug: string;
    description: string;
}

export const categories: Category[] = [

    {
        name: 'Marketing',
        slug: 'marketing',
        description: 'Marketing-Strategie und -Umsetzung',
    },

];

// Helper function to get category by slug
export function getCategoryBySlug(slug: string): Category | undefined {
    return categories.find((category) => category.slug === slug);
}
