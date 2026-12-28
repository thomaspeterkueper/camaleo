import { areas } from './areas.js';
import { services } from './services.js';
import { consultingOffers } from './consulting-offers.js';
import { knowledgeGuides } from './knowledge-guides.js';

export const contentPaths = ['/', ...areas.map(a => '/' + a.slug), ...services.map(s => '/' + s.slug), '/beratungsangebote', ...consultingOffers.map(o => '/beratungsangebote/' + o.slug), '/wissen', ...knowledgeGuides.map(g => '/wissen/' + g.slug), '/impressum', '/datenschutz'];
