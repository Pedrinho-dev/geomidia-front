import type { MediaStatus } from '../types';
const check = '<path d="m6 12 4 4 8-9"/>';
const pin = '<circle cx="12" cy="10" r="3" fill="white" stroke="none"/>';
const star = '<path d="m12 4 2 5 5 .5-4 3.5 1.2 5L12 15l-4.2 3 1.2-5-4-3.5L10 9z" fill="white" stroke="none"/>';
const diamond = '<path d="m12 5 7 7-7 7-7-7z" fill="white" stroke="none"/>';
const icons: Record<MediaStatus, [string, string, string?]> = {
  'novos processos': ['#0284c7','<path d="M7 4h8l3 3v13H7z M15 4v4h3 M9 13h7 M12.5 10v6"/>'],
  'aprovado': ['#087b3d', check], 'irregular': ['#b42318','<path d="M12 8v6 M12 17h.01"/>','triangle'],
  'sem processo': ['#111','<path d="m7 7 10 10 M17 7 7 17"/>'],
  'exigência': ['#ed5100','<rect x="7" y="7" width="10" height="10" fill="white" stroke="none"/>'],
  'permissão de instalação': ['#273785',check], 'indeferido/vistoria': ['#0089dc',pin,'pin'],
  'vistoria': ['#0089dc','<path d="M6 9h3l1-2h4l1 2h3v8H6z"/><circle cx="12" cy="13" r="2.5"/>'],
  'jurídico': ['#0089dc','<path d="M12 5v13 M8 19h8 M6 8h12 M8 8l-3 6h6z M16 8l-3 6h6z"/>'],
  'cartografia': ['#8f1040',diamond], 'arquivado/indeferido': ['#777',pin,'pin'],
  'certidão conformidade': ['#8d2b9b',check], 'análise': ['#fa3e47',pin,'pin'],
  'vencido': ['#8f1040',star], 'análise suspensa': ['#bc2013','<path d="M9 19V5h4a4 4 0 0 1 0 8H9"/>'],
  'implantado': ['#bc2013','<circle cx="12" cy="12" r="6" fill="white" stroke="none"/>'],
  'em andamento': ['#0089dc',star], 'sanado': ['#6fb43d',check], 'não sanado': ['#e3b600',diamond],
};
export function statusIconSvg(status: MediaStatus): string {
  const [color, symbol, shape] = icons[status] ?? icons['novos processos'];
  const bg = shape === 'pin' ? '<path d="M12 23S4 14.5 4 9a8 8 0 0 1 16 0c0 5.5-8 14-8 14z"/>' : shape === 'triangle' ? '<path d="M12 2 23 21H1z"/>' : '<circle cx="12" cy="12" r="11"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><g fill="${color}" stroke="white" stroke-width="1.3">${bg}</g><g fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${symbol}</g></svg>`;
}
