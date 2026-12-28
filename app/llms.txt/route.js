import { areas } from '../areas';
import { services } from '../services';
import { consultingOffers } from '../consulting-offers';
import { knowledgeGuides } from '../knowledge-guides';
import { absolute, indexingEnabled, siteDescription } from '../seo';

export const dynamic = 'force-static';
export function GET() {
  if (!indexingEnabled) return new Response('Not available before public release.\n', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
  const lines = ['# CAMALEO', '', '> ' + siteDescription, '', '## Leistungen', ...areas.map(a => '- [' + a.name + '](' + absolute('/' + a.slug) + '): ' + a.question), '', '## Technologien', ...services.map(s => '- [' + s.name + '](' + absolute('/' + s.slug) + ')'), '', '## Beratungsangebote', '- [Übersicht](' + absolute('/beratungsangebote') + ')', ...consultingOffers.map(o => '- [' + o.name + '](' + absolute('/beratungsangebote/' + o.slug) + ')'), '', '## Wissen & Praxis', ...knowledgeGuides.map(g => '- [' + g.title + '](' + absolute('/wissen/' + g.slug) + ')'), '', '## Weitere Informationen', '- [Wissen & Praxis](' + absolute('/wissen') + ')', '- [Impressum](' + absolute('/impressum') + ')', '- [Datenschutz](' + absolute('/datenschutz') + ')'];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
