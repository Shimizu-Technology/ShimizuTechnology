import type { ReactNode } from 'react';
import { DEMO } from '../shared/facts';
import Payday from './Payday';
import { piece } from './pieces';

/** A project's own colors, taken from the real product. */
export interface Colors {
  /** Under the opening. */
  top: string;
  topInk: string;
  /** Under every other dark section, and the end of the page. */
  dark: string;
  /** Under the light sections. */
  light: string;
  /** The button on the dark ground, and the words on it. */
  mark: string;
  onMark: string;
  /** The screen that stands for it at the end of another project's page. */
  tile?: string;
}

export interface Scene {
  title: string;
  text: string;
  ground: 'dark' | 'light';
  /** `wide` fills the page, `phone` stands beside its words. */
  size: 'wide' | 'phone';
  /** Under src/_directions/img. A phone gets `${src}-m`, one readable part, unless the picture is a phone screen. */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** The picture's own color, so there's never an empty box. */
  under: string;
}

export interface Story {
  /** A real number to lead with. */
  big?: string;
  say: string;
  star: ReactNode;
  hint: string;
  title: string;
  rows: [string, string][];
  scenes: Scene[];
  /** Said in words, after the pictures. */
  list: { title: string; items: [string, string][]; quote?: [string, string] } | null;
}

export const colors: Record<string, Colors> = {
  'cornerstone-payroll': { top: '#0f2548', topInk: '#fff', dark: '#0f2548', light: '#f9f7f1', mark: '#f7a823', onMark: '#0f2548' },
  'hafaloha-orders': { top: '#d2a13a', topInk: '#17130d', dark: '#17130d', light: '#fbf7ee', mark: '#d2a13a', onMark: '#17130d', tile: 'p/hafaloha-store' },
  'marianas-open': { top: '#0b0b0c', topInk: '#fff', dark: '#0b0b0c', light: '#f5f4f0', mark: '#d9ab45', onMark: '#0b0b0c' },
  'aire-services': { top: '#1a4a7a', topInk: '#fff', dark: '#0f2c4a', light: '#f4f6f8', mark: '#fff', onMark: '#0f2c4a' },
  hafagolf: { top: '#0b3b2e', topInk: '#fff', dark: '#0b3b2e', light: '#faf8f3', mark: '#d8b267', onMark: '#0b3b2e' },
};

export const stories: Record<string, Story> = {
  'cornerstone-payroll': {
    say: 'Cornerstone Accounting runs Guam payroll on software we built.',
    star: <Payday />,
    hint: `One payroll from both sides. Both screens are rolling out now. ${DEMO}`,
    title: 'Clients send their hours in different ways.',
    rows: [
      ['The hard part', 'Hours come in as POS exports, spreadsheets and standard files. Each payroll then needs Guam and federal taxes, checks, pay stubs and the client’s okay.'],
      ['What we built', 'One system for hours, pay runs and review. It prepares the checks, pay stubs and filing materials, and the firm reviews them.'],
      ['Now', 'Payroll for Guam businesses runs on it. The employer portal and the employee app are rolling out.'],
    ],
    scenes: [
      {
        title: 'Where Guam employers start.', text: 'The public homepage says who runs the payroll, what’s covered and where to sign in.',
        ground: 'dark', size: 'wide', src: 'p/pay-home', width: 2000, height: 1250, under: '#faf6ee',
        alt: 'Cornerstone Payroll’s homepage: Payroll for Guam businesses, run by Cornerstone Accounting',
      },
    ],
    list: {
      title: 'Guam forms and federal forms.',
      items: [
        ['W-2GU and Form 500', 'Guam wages and withholding'],
        ['Form 941 and 1099s', 'Federal, quarterly and year-end'],
        ['Checks and pay stubs', 'Every pay period'],
      ],
    },
  },
  'hafaloha-orders': {
    big: '850+',
    say: 'VIP orders at one concert, every one fulfilled. March\u00a029,\u00a02025.',
    star: piece('hafaloha-orders'),
    hint: 'Place an order, then be the crew. The order is made up, and the price is from the 2025 menu.',
    title: 'Every guest had to know when their food was ready.',
    rows: [
      ['What we built', 'An ordering app for VIP guests. They ordered on their phones and got pickup updates. Staff worked from one queue and marked each order ready.'],
      ['How it went', 'No downtime at the March 29 concert. Hafaloha used it again on July 5, 2025.'],
      ['Now', 'Both events are over, and online ordering is paused.'],
    ],
    scenes: [
      {
        title: 'Guests ordered from here.', text: 'Hafaloha’s own food photos, one big button, and the cart always in the corner. This is the ordering page in April 2025.',
        ground: 'dark', size: 'phone', src: 'p/hafaloha-store', width: 1120, height: 2075, under: '#fff',
        alt: 'Hafaloha’s ordering page on a phone, with an Order Now button and Musubi Spam under Popular Items',
      },
    ],
    list: {
      title: 'Two concerts at Ypao Beach Park.',
      items: [['March 29, 2025', 'Common Kings'], ['July 5, 2025', 'Maoli']],
      quote: ['The online ordering option is a valuable perk and adds to the VIP experience.', 'Hafaloha, on the March 2025 concert'],
    },
  },
  'marianas-open': {
    big: '7',
    say: 'languages on one jiu-jitsu tournament site, for people across Guam and the Asia-Pacific.',
    star: piece('marianas-open'),
    hint: 'Pick a language. Every screen is from the live site.',
    title: '769 competitors came from 16 countries.',
    rows: [
      ['The hard part', 'That was one weekend, the Guam Marianas Open in October 2026. The 2027 series also stops in Tokyo, Manila and Taipei. People need dates, rules and registration in a language they read.'],
      ['What we built', 'One site in seven languages for the calendar, registration links, rules, streams, results and rankings.'],
      ['Now', 'It’s live. Staff update events, results and translations themselves.'],
    ],
    scenes: [
      {
        title: 'Results from the whole event.', text: 'All 305 divisions of the October 2026 tournament, with medals by academy.',
        ground: 'dark', size: 'wide', src: 'p/mo-results', width: 2000, height: 1250, under: '#0a0a0b',
        alt: 'Guam Marianas Open 2026 results: 769 competitors, 305 divisions, 16 countries and 61 academies',
      },
      {
        title: 'The whole series on one page.', text: 'Each stop has its date, its venue and the right registration links, for gi and no-gi.',
        ground: 'light', size: 'wide', src: 'p/mo-events', width: 2000, height: 1250, under: '#111217',
        alt: 'The 2027 calendar, starting with the Guam Copa de Marianas on January 30 at the University of Guam Calvo Fieldhouse',
      },
      {
        title: 'Official rankings, one belt at a time.', text: 'Athletes pick a season, age group and belt to see where they stand in the ASJJF Marianas Pro.',
        ground: 'dark', size: 'phone', src: 'p/mo-rankings', width: 1170, height: 2166, under: '#0a0a0b',
        alt: 'Official ASJJF Marianas Pro Ranking 2026 on a phone, with filters for season, age group and belt',
      },
    ],
    list: null,
  },
};
