import base from './mineral-base.json';

export type Risk = 'Todos' | 'Alto' | 'Médio' | 'Baixo';
export const records = base.records;
export const riskCount = (risk: Risk) => records.filter(r => risk === 'Todos' || r.risk === risk).length;
export const matchesRisk = (classification: string, risk: Risk) => risk === 'Todos' || classification === risk;
export const number = (value: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(value);
export const history = base.history;
export const filteredHistory = (start: number, risk: Risk) => history.filter(r => r.year >= start).map(r => ({ ...r, garimpo: matchesRisk('Alto', risk) ? r.garimpo : null, industrial: matchesRisk('Médio', risk) ? r.industrial : null, share: matchesRisk('Médio', risk) ? r.share : null }));
export const kpis = [
  { id: 'HIST_122', label: 'Área garimpada no Brasil', value: '278.000', unit: 'ha', badge: '70,74% do total minerado', text: 'Salto de +2.523% desde 1985, superando a lavra industrial de 115.000 ha.', source: 'MapBiomas · Coleção 10', risk: 'Alto', detail: 'Em 1985, a área garimpada era de 10.600 ha. Em 2025, chegou a 278.000 ha. A série anual completa foi extraída da planilha enviada; os valores não foram interpolados.' },
  { id: 'REG-202', label: 'Logística em áreas protegidas', value: '804', unit: 'pistas', badge: '28,0% do total na Amazônia', text: '2.869 pistas mapeadas: 320 em TIs e 498 em UCs. 456 a ≤ 5 km de lavras.', source: 'Solved / MapBiomas', risk: 'Alto', detail: '804 é o total consolidado de pistas em áreas protegidas. As contagens de 320 em TIs e 498 em UCs não devem ser somadas como categorias exclusivas: o material enviado não esclarece a diferença de 14 registros. 456 pistas estão a até 5 km de lavras.' },
  { id: 'PROT_124', label: 'Pressão no Xingu & TIs', value: '13.790', unit: 'ha', badge: 'TI Kayapó · maior área em TIs', text: '70% da lavra a < 500 m de rios e 11.500 ha desmatados no Corredor Xingu.', source: 'MapBiomas / MAAP 239', risk: 'Alto', detail: 'TI Kayapó: 13.790 ha de área garimpada (referência 2022). O Corredor Xingu apresenta 11.500 ha de perda florestal entre 2018 e 2024. O custo socioambiental estimado de US$ 1,6 bilhão se refere ao recorte AMW da base, não a uma soma entre os dois territórios.' },
  { id: 'DELL_171', label: 'Conformidade Dell · RMAP', value: '89,4', unit: '%', badge: '219 / 245 fundições conformes', text: '100% conformes nas 31 SORs em áreas de risco vs. 85,16% de inadimplência CFEM no Pará.', source: 'Dell Form SD 2025 / ANM', risk: 'Médio', detail: '219 ÷ 245 = 89,4% de conformidade RMAP no recorte Dell de 2025. A base também contém outro recorte de 229 fundições e 223 conformes, que não é combinado com este. A inadimplência CFEM no Pará é um indicador distinto, de 85,16%; não representa uma taxa de fornecedores Dell.' },
];
const areaIds = ['PROT_138','PROT_124','REG-196','PROT_126','PROT_139','PROT_128','REG-200','PROT_140'];
const runwayIds = ['REG-205','REG-206','REG-198','REG-199'];
const labels: Record<string, string> = { 'REG-196': 'Corredor Xingu', 'REG-200': 'ESEC Juami-Japurá', 'REG-205': 'Bacia do Rio Tapajós', 'REG-206': 'Itaituba · PA', 'REG-198': 'APA Triunfo do Xingu', 'REG-199': 'Floresta Estadual do Paru' };
export const territoryData = (mode: 'area' | 'runways', risk: Risk) => {
  const ids = mode === 'area' ? areaIds : runwayIds;
  const selected = ids.flatMap(id => { const r = records.find(row => row.id === id); return r && matchesRisk(r.risk, risk) ? [{ ...r, label: labels[id] ?? r.territory }] : []; });
  if (mode === 'runways' && matchesRisk('Alto', risk)) {
    const r = records.find(row => row.id === 'PROT_126');
    if (r) selected.push({ ...r, value: 21, label: 'TI Munduruku', unit: 'pistas' });
  }
  return selected;
};
export type Territory = ReturnType<typeof territoryData>[number];
// Painel focado no ponto cego de rastreabilidade na origem (upstream) da cadeia 3TG.
export const highRiskShare = (riskCount('Alto') / records.length) * 100;
export type Kpi = { value: string; unit?: string; title: string; caption: string; scenario: 'atual' | 'projetado' };
export const focusKpis: Kpi[] = [
  { value: '89,4', unit: '%', title: 'Refinadoras conformes', caption: '219/245 auditadas', scenario: 'atual' },
  { value: number(highRiskShare), unit: '%', title: 'Elos em Risco Alto', caption: `${riskCount('Alto')}/${records.length} registros`, scenario: 'atual' },
  { value: '70,7', unit: '%', title: 'Garimpo na área minerada', caption: '278 mil ha', scenario: 'atual' },
  { value: '100', unit: '%', title: 'Refinadoras conformes', caption: '245/245 monitoradas', scenario: 'projetado' },
  { value: '4,2', unit: '%', title: 'Risco Alto residual', caption: 'Queda de 90%', scenario: 'projetado' },
  { value: '0', title: 'Multas e passivos ambientais', caption: '100% triagem prévia', scenario: 'projetado' },
];
const top5Ids = ['PROT_138', 'PROT_124', 'PROT_126', 'PROT_139', 'PROT_128'];
export const protectedTop5 = (risk: Risk) => top5Ids.flatMap(id => { const r = records.find(row => row.id === id); return r && matchesRisk(r.risk, risk) ? [{ id: r.id, label: r.territory, value: r.value, risk: r.risk, source: r.source }] : []; });
export const auditParadox = [
  { label: 'RMAP · 31 SORs em zonas de risco', value: 100, tone: 'compliant' },
  { label: 'Inadimplência CFEM na origem · PA', value: 85.16, tone: 'risk' },
];
export const projection = [
  { metric: 'Refinadoras', atual: 89.4, projetado: 100 },
  { metric: 'Rastreabilidade', atual: 24, projetado: 96.5 },
  { metric: 'Blindagem', atual: 56.2, projetado: 100 },
];
const percentOfRecords = (count: number) => Number(((count / records.length) * 100).toFixed(1));
export const riskDistribution = [
  {
    cenario: 'Antes',
    alto: percentOfRecords(riskCount('Alto')),
    medio: percentOfRecords(riskCount('Médio')),
    baixo: percentOfRecords(riskCount('Baixo')),
    metadados: percentOfRecords(records.filter(record => record.risk === 'Metadado Modelo IA').length),
  },
  { cenario: '2 anos depois', alto: 4.2, medio: 18.8, baixo: 77, metadados: 0 },
];
