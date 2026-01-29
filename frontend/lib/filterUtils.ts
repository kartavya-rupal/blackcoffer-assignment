import { Insight } from '@/types/insight';

export const extractFilterOptions = (data: Insight[]) => {
    const options: Record<string, string[]> = {
        end_year: [],
        topic: [],
        sector: [],
        region: [],
        pestle: [],
        source: [],
        country: [],
    };

    const temp: Record<string, string[]> = {
        end_year: [],
        topic: [],
        sector: [],
        region: [],
        pestle: [],
        source: [],
        country: [],
    };

    data.forEach((item) => {
        if (item.end_year) temp.end_year.push(String(item.end_year));
        if (item.topic) temp.topic.push(item.topic.trim());
        if (item.sector) temp.sector.push(item.sector.trim());
        if (item.region) temp.region.push(item.region.trim());
        if (item.pestle) temp.pestle.push(item.pestle.trim());
        if (item.source) temp.source.push(item.source.trim());
        if (item.country) temp.country.push(item.country.trim());
    });

    for (const key in temp) {
        options[key] = Array.from(new Set(temp[key])).sort();
    }

    return options;
};