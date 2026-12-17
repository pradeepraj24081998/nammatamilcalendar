export interface GuideTable {
  captionTa: string;
  captionEn: string;
  headersTa: string[];
  headersEn: string[];
  rowsTa: string[][];
  rowsEn: string[][];
}

export interface GuideArticle {
  slug: string;
  titleTa: string;
  titleEn: string;
  summaryTa: string;
  summaryEn: string;
  readTime: string;
  publishedDate: string;
  lastUpdated: string;
  sourcesTa: string;
  sourcesEn: string;
  relatedSlugs?: string[];
  table?: GuideTable;
  sections: {
    headingTa: string;
    headingEn: string;
    contentTa: string;
    contentEn: string;
  }[];
  faqs: {
    qTa: string;
    aTa: string;
    qEn: string;
    aEn: string;
  }[]; 
}
