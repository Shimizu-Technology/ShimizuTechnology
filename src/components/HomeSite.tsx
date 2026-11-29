import App from '../App';
import Contact from './Contact';
import WorkPage from './WorkPage';
import CarePage from './marketing/CarePage';
import EventsPage from './marketing/EventsPage';
import PayrollPage from './marketing/PayrollPage';
import ServicesPage from './marketing/ServicesPage';
import SiteFrame from './marketing/SiteFrame';
import '../marketing.css';

export default function HomeSite() {
  switch (window.location.pathname.replace(/(?:\/index\.html)?\/?$/, '')) {
    case '/work': return <WorkPage />;
    case '/services': return <ServicesPage />;
    case '/services/care': return <CarePage />;
    case '/payroll': return <PayrollPage />;
    case '/events': return <EventsPage />;
    case '/contact': return <SiteFrame><Contact standalone /></SiteFrame>;
    default: return <App />;
  }
}
