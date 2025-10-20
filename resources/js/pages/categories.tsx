import AppLayout from '@/layouts/app-layout';
import categoriesRoute from '@/routes/categories';
import { Head, usePage } from '@inertiajs/react';
import CategoriesWidget from '../components/categories-widget';

type Category = { id: number; name: string };

type PageProps = {
    categories: Category[];
};

export default function CategoriesPage() {
    const { categories = [] } = usePage<PageProps>().props;
    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Категории', href: categoriesRoute.index.url() },
            ]}
        >
            <Head title="Категории" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <CategoriesWidget categories={categories} />
            </div>
        </AppLayout>
    );
}
