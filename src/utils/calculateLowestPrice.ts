import type { Turf } from "../types/turf";

export function calculateLowestPrice(turf: Turf): number {
    return Math.min(
        ...turf.offerings.map((offering) => offering.pricePerHour)
    );
}