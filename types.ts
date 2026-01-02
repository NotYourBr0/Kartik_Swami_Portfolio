
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  category: 'Full Stack' | 'AI/ML' | 'Data Analysis' | 'Tools';
  imageUrl: string;
  gallery?: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Achievement {
  id: number;
  title: string;
  date: string;
  issuer: string;
  type: 'Certification' | 'Award' | 'Hackathon';
  image: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  date: string;
  image: string;
  content: React.ReactNode;
}

export type ViewState = 
  | { type: 'home' }
  | { type: 'project', project: Project }
  | { type: 'achievement', achievement: Achievement };
