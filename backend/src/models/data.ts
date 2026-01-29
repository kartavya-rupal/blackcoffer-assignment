import mongoose, { Schema, Document } from "mongoose";

export interface InsightDocument extends Document {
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

    added: Date | null;
    published: Date | null;
}

const InsightSchema = new Schema<InsightDocument>(
    {
        end_year: { type: Number, default: null },
        start_year: { type: Number, default: null },

        intensity: { type: Number, default: null },
        likelihood: { type: Number, default: null },
        relevance: { type: Number, default: null },
        impact: { type: Number, default: null },

        sector: { type: String, default: null },
        topic: { type: String, default: null },
        insight: { type: String, default: null },
        title: { type: String, default: null },
        url: { type: String, default: null },

        region: { type: String, default: null },
        country: { type: String, default: null },

        pestle: { type: String, default: null },
        source: { type: String, default: null },

        added: { type: Date, default: null },
        published: { type: Date, default: null },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<InsightDocument>(
    "Insight",
    InsightSchema
);