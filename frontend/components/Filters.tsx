'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Insight } from '@/types/insight';
import { extractFilterOptions } from '@/lib/filterUtils';

interface FiltersProps {
    onChange: (filters: Record<string, string>) => void;
    data?: Insight[];
}

export default function Filters({ onChange, data = [] }: FiltersProps) {
    const [filters, setFilters] = useState<Record<string, string>>({});
    const [openKey, setOpenKey] = useState<string | null>(null);
    const [options, setOptions] = useState<Record<string, string[]>>({
        end_year: [],
        topic: [],
        sector: [],
        region: [],
        pestle: [],
        source: [],
        country: [],
    });

    useEffect(() => {
        if (data.length) {
            setOptions(extractFilterOptions(data));
        }
    }, [data]);

    const labels: Record<string, string> = {
        end_year: 'End Year',
        topic: 'Topic',
        sector: 'Sector',
        region: 'Region',
        pestle: 'PESTLE',
        source: 'Source',
        country: 'Country',
    };

    const selectValue = (key: string, value: string) => {
        const updated = { ...filters, [key]: value };
        setFilters(updated);
        onChange(updated);
        setOpenKey(null);
    };

    const clearFilter = (key: string) => {
        const updated = { ...filters };
        delete updated[key];
        setFilters(updated);
        onChange(updated);
    };

    const clearAll = () => {
        setFilters({});
        setOpenKey(null);
        onChange({});
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
                {Object.entries(labels).map(([key, label]) => (
                    <div key={key} className="relative">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setOpenKey(openKey === key ? null : key)}
                                className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-all hover:border-primary hover:shadow-md"
                            >
                                <span className="text-muted-foreground">{label}</span>
                                {filters[key] && (
                                    <span className="rounded-full bg-primary/10 px-2.5 text-xs font-semibold text-primary">
                                        {filters[key]}
                                    </span>
                                )}
                                <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            </button>

                            {filters[key] && (
                                <button
                                    onClick={() => clearFilter(key)}
                                    className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        {openKey === key && (
                            <div className="absolute right-0 z-50 mt-2 w-48 rounded-lg border border-border bg-card shadow-lg">
                                <div className="max-h-64 overflow-y-auto p-2">
                                    {options[key]?.map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => selectValue(key, opt)}
                                            className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-primary hover:text-primary-foreground"
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {Object.keys(filters).length > 0 && (
                <button
                    onClick={clearAll}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                    <X className="h-4 w-4" />
                    Clear all filters
                </button>
            )}
        </div>
    );
}