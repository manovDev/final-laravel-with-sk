import TransactionsWidget from '@/components/transactions-widget';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';

type Category = { id: number; name: string };
type Transaction = {
    id: number;
    amount: number;
    type: 'income' | 'expense';
    category_id: number;
    category?: Category;
    description?: string;
    date: string;
};

type PageProps = {
    transactions: Transaction[];
    categories: Category[];
};

export default function TransactionsPage() {
    const { transactions = [], categories = [] } = usePage<PageProps>().props;
    return (
        <AppLayout
            breadcrumbs={[{ title: 'Транзакции', href: '/transactions' }]}
        >
            <Head title="Транзакции" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <TransactionsWidget
                    transactions={transactions}
                    categories={categories}
                />
            </div>
        </AppLayout>
    );
}
