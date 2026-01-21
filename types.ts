import { ReactNode } from 'react';

export interface LocationPoint {
  name: string;
  coords?: string; // Placeholder for map link generation
}

export interface DayPlan {
  date: string;
  title: string;
  activities: ReactNode; // Pre-formatted JSX to support links and bold text
  locations: LocationPoint[];
}

export interface PlanData {
  id: string;
  name: string;
  shortName: string;
  welcome: {
    imageUrl: string; // Added image URL
    title: string;
    description: ReactNode;
    bullets?: ReactNode;
  };
  days: DayPlan[];
  food: {
    title: string;
    content: ReactNode;
  };
  secrets: {
    title: string;
    content: ReactNode;
  };
}

export enum Tab {
  WELCOME = 'welcome',
  ITINERARY = 'itinerary',
  FOOD = 'food',
  SECRETS = 'secrets',
  DOWNLOAD = 'download'
}