export interface ResultSearchAll {
    organic_results: OrganicResults[];
}

export interface OrganicResults {
    title: string;
    link: string;
    snippet: string;
    favicon: string;
    siteLinks: SiteLinks;
}

export interface SiteLinks {
    inline: Inline[];
}

interface Inline {
    title: string;
    link: string;
}