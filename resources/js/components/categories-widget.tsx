import * as CategoryController from '@/actions/App/Http/Controllers/CategoryController';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { router, useForm } from '@inertiajs/react';

type Category = { id: number; name: string };

export default function CategoriesWidget({
    categories = [],
}: {
    categories?: Category[];
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setData(e.target.name as keyof typeof data, e.target.value);
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(CategoryController.store.url(), {
            onSuccess: () => {
                reset('name');
                router.reload({ only: ['categories'] });
            },
        });
    }

    return (
        <div className="space-y-6">
            <Card className="border-2">
                <div className="border-b bg-muted/40 px-6 py-4">
                    <h2 className="text-lg font-semibold">Нова категория</h2>
                </div>
                <form onSubmit={handleSubmit} className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-end">
                        <div className="flex flex-1 flex-col gap-2">
                            <Label htmlFor="name">Име на категорията</Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="напр. Храна, Транспорт, Заплата..."
                                value={data.name}
                                onChange={handleChange}
                                required
                                className="h-10"
                            />
                            {errors.name && (
                                <p className="text-xs text-destructive">
                                    {errors.name}
                                </p>
                            )}
                        </div>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="h-10 cursor-pointer bg-green-600 hover:bg-green-700"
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
                            {processing ? 'Добавяне...' : 'Добави категория'}
                        </Button>
                    </div>
                </form>
            </Card>

            <Card className="border-2">
                <div className="border-b bg-muted/40 px-6 py-4">
                    <h2 className="text-lg font-semibold">Всички категории</h2>
                </div>
                <div className="p-6">
                    {categories.length === 0 ? (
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
                                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                                    />
                                </svg>
                            </div>
                            <p className="text-muted-foreground">
                                Все още няма добавени категории
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Създайте категории за организиране на
                                транзакциите
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                            {categories.map((cat) => (
                                <div
                                    key={cat.id}
                                    className="group relative flex items-center gap-3 rounded-lg border-2 border-blue-200 bg-blue-50/50 p-4 transition-all hover:bg-blue-50 hover:shadow-md"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xl">
                                        🏷️
                                    </div>
                                    <div className="flex-1 font-semibold">
                                        {cat.name}
                                    </div>
                                    <Button
                                        size="sm"
                                        className="cursor-pointer bg-red-600 text-white hover:bg-red-700"
                                        onClick={() => {
                                            if (
                                                confirm(
                                                    'Сигурни ли сте, че искате да изтриете тази категория?',
                                                )
                                            ) {
                                                router.delete(
                                                    CategoryController.destroy.url(
                                                        cat.id,
                                                    ),
                                                    {
                                                        onSuccess: () =>
                                                            router.reload({
                                                                only: [
                                                                    'categories',
                                                                ],
                                                            }),
                                                    },
                                                );
                                            }
                                        }}
                                    >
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
