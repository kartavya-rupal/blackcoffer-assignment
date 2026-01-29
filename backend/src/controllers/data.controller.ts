import type { Request, Response } from "express";
import Insight from "../models/data.js";

export const getData = async (req: Request, res: Response) => {
    const query: Record<string, unknown> = {};

    Object.entries(req.query).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
            query[key] = value;
        }
    });

    const data = await Insight.find(query);
    res.json(data);
};