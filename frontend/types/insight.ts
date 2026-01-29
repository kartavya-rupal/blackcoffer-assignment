export interface Insight {
    end_year: number | null;
    start_year: number | null;

    intensity: number | null;
    likelihood: number | null;
    relevance: number | null;
    impact: number | null;

    sector: string | null;
    topic: string | null;
    insight: string | null;
    title: string | null;
    url: string | null;

    region: string | null;
    country: string | null;

    pestle: string | null;
    source: string | null;

    added: string | null;
    published: string | null;
}