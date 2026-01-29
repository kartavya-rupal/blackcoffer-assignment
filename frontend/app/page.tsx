'use client';

import { useEffect, useState } from 'react';
import { Insight } from '@/types/insight';
import { fetchInsights } from '@/lib/api';
import Filters from '@/components/Filters';
import IntensityBarChart from '@/components/IntensityBarChart';
import IntensityLineChart from '@/components/IntensityLineChart';
import StatCard from '@/components/StatCard';

export default function HomePage() {
  const [allData, setAllData] = useState<Insight[]>([]);
  const [data, setData] = useState<Insight[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchInsights({})
      .then((res) => {
        setAllData(res);
        setData(res);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (Object.values(filters).every((v) => !v)) {
      setData(allData);
      return;
    }

    const filteredData = allData.filter((item) => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        const fieldValue = item[key as keyof Insight];
        return String(fieldValue).toLowerCase() === String(value).toLowerCase();
      });
    });

    setData(filteredData);
  }, [filters, allData]);

  const intensityData = data.filter((d) => d.intensity !== null);
  const relevanceData = data.filter((d) => d.relevance !== null);
  const likelihoodData = data.filter((d) => d.likelihood !== null);

  const stats = {
    total: data.length,
    avgIntensity: intensityData.length
      ? (
        intensityData.reduce((sum, d) => sum + (d.intensity || 0), 0) /
        intensityData.length
      ).toFixed(2)
      : '0',
    avgRelevance: relevanceData.length
      ? (
        relevanceData.reduce((sum, d) => sum + (d.relevance || 0), 0) /
        relevanceData.length
      ).toFixed(2)
      : '0',
    avgLikelihood: likelihoodData.length
      ? (
        likelihoodData.reduce((sum, d) => sum + (d.likelihood || 0), 0) /
        likelihoodData.length
      ).toFixed(2)
      : '0',
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Market Insights Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Analyze global trends with interactive visualizations and intelligent filtering
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-5 text-base font-semibold text-foreground">
            Refine Your Search
          </h2>
          <Filters onChange={(f) => setFilters(f)} data={allData} />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Insights" value={stats.total.toString()} />
          <StatCard label="Avg Intensity" value={stats.avgIntensity} />
          <StatCard label="Avg Relevance" value={stats.avgRelevance} />
          <StatCard label="Avg Likelihood" value={stats.avgLikelihood} />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h3 className="mb-6 text-base font-semibold text-foreground">
              Intensity by Country
            </h3>
            {loading ? (
              <div className="flex h-96 items-center justify-center text-muted-foreground">
                Loading...
              </div>
            ) : (
              <IntensityBarChart data={data} />
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h3 className="mb-6 text-base font-semibold text-foreground">
              Trend Analysis
            </h3>
            {loading ? (
              <div className="flex h-96 items-center justify-center text-muted-foreground">
                Loading...
              </div>
            ) : (
              <IntensityLineChart data={data} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}