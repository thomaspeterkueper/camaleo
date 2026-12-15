import { areas } from '../areas';
import { services } from '../services';
import { absolute, indexingEnabled, siteDescription } from '../seo';

export const dynamic = 'force-static';
export function GET() {
  if (!indexingEnabled) return new Response('Not available before public release.\n', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
  const lines = ['# CAMALEO', '', '> ' + siteDescription, '', '## Leistungen', ...areas.map(a => '- [' + a.name + '](' + absolute('/' + a.slug) + '): ' + a.question), '', '## Technologien', ...services.map(s => '- [' + s.name + '](' + absolute('/' + s.slug) + ')'), '', '## Weitere Informationen', '- [Wissen & Praxis](' + absolute('/wissen') + ')', '- [Impressum](' + absolute('/impressum') + ')', '- [Datenschutz](' + absolute('/datenschutz') + ')'];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
