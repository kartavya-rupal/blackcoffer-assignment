import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import Insight from "./models/data.js";

dotenv.config();

/* ✅ Proper ESM-safe __dirname */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ✅ Correct path to jsondata.json */
const filePath = path.resolve(__dirname, "../../jsondata.json");

const rawData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

const normalizeNumber = (val: any): number | null =>
    val === "" || val === undefined ? null : Number(val);

const normalizeString = (val: any): string | null =>
    val === "" || val === undefined ? null : String(val);

const normalizeDate = (val: any): Date | null => {
    if (!val || val === "") return null;
    const date = new Date(val);
    return isNaN(date.getTime()) ? null : date;
};

const formattedData = rawData.map((item: any) => ({
    end_year: normalizeNumber(item.end_year),
    start_year: normalizeNumber(item.start_year),

    intensity: normalizeNumber(item.intensity),
    likelihood: normalizeNumber(item.likelihood),
    relevance: normalizeNumber(item.relevance),
    impact: normalizeNumber(item.impact),

    sector: normalizeString(item.sector),
    topic: normalizeString(item.topic),
    insight: normalizeString(item.insight),
    title: normalizeString(item.title),
    url: normalizeString(item.url),

    region: normalizeString(item.region),
    country: normalizeString(item.country),

    pestle: normalizeString(item.pestle),
    source: normalizeString(item.source),

    added: normalizeDate(item.added),
    published: normalizeDate(item.published),
}));

const importData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI!);

        await Insight.deleteMany();
        await Insight.insertMany(formattedData);

        console.log(`✅ Imported ${formattedData.length} records`);
        process.exit(0);
    } catch (error) {
        console.error("❌ Import failed:", error);
        process.exit(1);
    }
};

importData();