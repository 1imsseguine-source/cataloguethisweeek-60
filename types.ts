
import React from 'react';

export interface Article {
  slug: string;
  title: string;
  category: string;
  publishDate: string;
  intro: string;
  component: React.ComponentType;
  metaDescription: string;
  keywords: string;
}
