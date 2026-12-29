import type { ReactElement } from 'react';
import CarePage from './CarePage';
import ContactPage from './ContactPage';
import EventsPage from './EventsPage';
import MissingPage from './MissingPage';
import PayrollPage from './PayrollPage';
import ServicesPage from './ServicesPage';
import WorkPage from './WorkPage';
import mount from './shared/mount';

const pages: Record<string, ReactElement> = {
  '/work/': <WorkPage />, '/services/': <ServicesPage />, '/services/care/': <CarePage />, '/payroll/': <PayrollPage />,
  '/events/': <EventsPage />, '/contact/': <ContactPage />, '/404.html': <MissingPage />,
};

mount(pages[document.documentElement.dataset.page!]);
