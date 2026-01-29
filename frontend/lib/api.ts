import { Insight } from '@/types/insight';

export const fetchInsights = async (
    params: Record<string, string | number | undefined>
): Promise<Insight[]> => {
    const searchParams = new URLSearchParams();

    for (const key in params) {
        const value = params[key];
        if (value !== undefined && value !== '') {
            searchParams.append(key, String(value));
        }
    }

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}?${searchParams.toString()}`,
        { cache: 'no-store' }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch data');
    }

    return response.json();
};