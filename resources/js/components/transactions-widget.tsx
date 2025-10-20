import * as TransactionController from '@/actions/App/Http/Controllers/TransactionController';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { router, useForm } from '@inertiajs/react';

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

export default function TransactionsWidget({
    transactions = [],
    categories = [],
}: {
    transactions?: Transaction[];
    categories?: Category[];
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        amount: '',
        type: 'expense' as 'income' | 'expense',
        category_id: categories.length > 0 ? String(categories[0].id) : '',
        description: '',
        date: new Date().toISOString().slice(0, 10),
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setData(e.target.name as keyof typeof data, e.target.value);
    }

    function handleSelect(name: keyof typeof data, value: string) {
        setData(name, value);
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(TransactionController.store.url(), {
            onSuccess: () => {
                reset('amount', 'description');
                router.reload({ only: ['transactions'] });
            },
        });
    }

    return (
        <div className="space-y-6">
            <Card className="border-2">
                <div className="border-b bg-muted/40 px-6 py-4">
                    <h2 className="text-lg font-semibold">Нова транзакция</h2>
                </div>
                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="amount">Сума</Label>
                            <Input
                                id="amount"
                                name="amount"
                                type="number"
                                step="0.01"
                                required
                                placeholder="0.00"
                                value={data.amount}
                                onChange={handleChange}
                                className="h-10"
                            />
                            {errors.amount && (
                                <p className="text-xs text-destructive">
                                    {errors.amount}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="type">Тип</Label>
                            <Select
                                value={data.type}
                                onValueChange={(v) => handleSelect('type', v)}
                                required
                            >
                                <SelectTrigger id="type" className="h-10">
                                    <SelectValue placeholder="Избери" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="expense">
                                        💸 Разход
                                    </SelectItem>
                                    <SelectItem value="income">
                                        💰 Приход
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.type && (
                                <p className="text-xs text-destructive">
                                    {errors.type}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 md:col-span-2">
                            <Label htmlFor="category">Категория</Label>
                            <Select
                                value={data.category_id}
                                onValueChange={(v) =>
                                    handleSelect('category_id', v)
                                }
                                required
                            >
                                <SelectTrigger id="category" className="h-10">
                                    <SelectValue placeholder="Избери категория" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((c) => (
                                        <SelectItem
                                            key={c.id}
                                            value={String(c.id)}
                                        >
                                            <span className="flex items-center gap-2">
                                                🏷️ {c.name}
                                            </span>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.category_id && (
                                <p className="text-xs text-destructive">
                                    {errors.category_id}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="date">Дата</Label>
                            <Input
                                id="date"
                                name="date"
                                type="date"
                                required
                                value={data.date}
                                onChange={handleChange}
                                className="h-10"
                            />
                            {errors.date && (
                                <p className="text-xs text-destructive">
                                    {errors.date}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 md:col-span-3">
                            <Label htmlFor="description">Описание</Label>
                            <Input
                                id="description"
                                name="description"
                                placeholder="Опционално"
                                value={data.description}
                                onChange={handleChange}
                                className="h-10"
                            />
                            {errors.description && (
                                <p className="text-xs text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>
                        <div className="flex items-end md:col-span-3">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="h-10 w-full cursor-pointer bg-green-600 hover:bg-green-700"
                                size="lg"
                            >
                                <svg
                                    className="mr-2 h-4 w-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 4v16m8-8H4"
                                    />
                                </svg>
                                {processing
                                    ? 'Добавяне...'
                                    : 'Добави транзакция'}
                            </Button>
                        </div>
                    </div>
                </form>
            </Card>

            <Card className="border-2">
                <div className="border-b bg-muted/40 px-6 py-4">
                    <h2 className="text-lg font-semibold">
                        История на транзакциите
                    </h2>
                </div>
                <div className="p-6">
                    {transactions.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="mb-4 rounded-full bg-muted p-4">
                                <svg
                                    className="h-8 w-8 text-muted-foreground"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                            </div>
                            <p className="text-muted-foreground">
                                Все още няма добавени транзакции
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Започнете като добавите първата си транзакция
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {transactions.map((tx) => (
                                <div
                                    key={tx.id}
                                    className="group relative flex items-center gap-5 rounded-xl border-2 border-gray-200 bg-white p-5 shadow-md transition-all hover:border-gray-300 hover:shadow-xl"
                                >
                                    <div
                                        className={cn(
                                            'flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full text-3xl shadow-md',
                                            tx.type === 'income'
                                                ? 'bg-gradient-to-br from-green-500 to-green-600'
                                                : 'bg-gradient-to-br from-red-500 to-red-600',
                                        )}
                                    >
                                        {tx.type === 'income' ? '💰' : '💸'}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span
                                                className={cn(
                                                    'text-2xl font-bold',
                                                    tx.type === 'income'
                                                        ? 'text-green-600'
                                                        : 'text-red-600',
                                                )}
                                            >
                                                {tx.type === 'income'
                                                    ? '+'
                                                    : '-'}
                                                {tx.amount} лв.
                                            </span>
                                            <span
                                                className={cn(
                                                    'rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase',
                                                    tx.type === 'income'
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-red-100 text-red-700',
                                                )}
                                            >
                                                {tx.type === 'income'
                                                    ? 'Приход'
                                                    : 'Разход'}
                                            </span>
                                        </div>
                                        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                                            <span className="inline-flex items-center gap-1.5 rounded-md bg-gray-100 px-3 py-1.5 font-semibold text-gray-700">
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                                                    />
                                                </svg>
                                                {tx.category?.name}
                                            </span>
                                            <span className="text-gray-400">
                                                •
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 font-medium text-gray-600">
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                                {tx.date}
                                            </span>
                                            {tx.description && (
                                                <>
                                                    <span className="text-gray-400">
                                                        •
                                                    </span>
                                                    <span className="text-gray-600 italic">
                                                        {tx.description}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="cursor-pointer bg-red-600 text-white hover:bg-red-700"
                                        onClick={() => {
                                            if (
                                                confirm(
                                                    'Сигурни ли сте, че искате да изтриете тази транзакция?',
                                                )
                                            ) {
                                                router.delete(
                                                    TransactionController.destroy.url(
                                                        tx.id,
                                                    ),
                                                    {
                                                        onSuccess: () =>
                                                            router.reload({
                                                                only: [
                                                                    'transactions',
                                                                ],
                                                            }),
                                                    },
                                                );
                                            }
                                        }}
                                    >
                                        <svg
                                            className="mr-1 h-4 w-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                            />
                                        </svg>
                                        Изтрий
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
}
