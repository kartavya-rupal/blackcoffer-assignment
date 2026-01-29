'use client';

import React from "react"

interface StatCardProps {
    label: string;
    value: string;
    subtitle?: string;
    icon?: React.ReactNode;
}

export default function StatCard({ label, value, subtitle, icon }: StatCardProps) {
    return (
        <div className="group rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:border-primary hover:shadow-md">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">{label}</p>
                    <p className="mt-3 text-4xl font-bold text-foreground">{value}</p>
                    {subtitle && (
                        <p className="mt-2 text-xs text-muted-foreground">{subtitle}</p>
                    )}
                </div>
                {icon && (
                    <div className="ml-2 rounded-lg bg-primary/10 p-3 text-primary transition-all group-hover:bg-primary/20">
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}
