import { createContext, useContext } from "react";
import type { BlogPost } from "@/types/blog";

/** Blog content fetched at build time and stored in the page, so articles are readable before any request. */
export interface InitialData {
    posts?: BlogPost[];
    nextCursor?: string | null;
    post?: BlogPost;
    related?: BlogPost[];
}

export const InitialDataContext = createContext<InitialData>({});

export const useInitialData = () => useContext(InitialDataContext);
