import { info } from "console";
import { Character } from "./character";

export interface ApiResponse {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: Character[]; // You can replace 'any' with a specific type if you know the structure of the results
}
