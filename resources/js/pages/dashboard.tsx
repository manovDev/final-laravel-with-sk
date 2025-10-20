import * as TransactionController from '@/actions/App/Http/Controllers/TransactionController';
import TransactionsWidget from '@/components/transactions-widget';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        fetch(TransactionController.index.url())
            .then((r) => r.json())
            .then(setTransactions);
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <TransactionsWidget transactions={transactions} />
            </div>
        </AppLayout>
    );
}
