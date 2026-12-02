import { describe, expect, it } from 'vitest';
import { records, riskCount, history, filteredHistory, territoryData, highRiskShare, protectedTop5, projection, focusKpis, riskDistribution } from '../data/dashboard';

describe('Base enviada e regras do painel', () => {
  it('preserva os 210 registros consolidados', () => expect(records).toHaveLength(210));
  it('classifica 92 registros de risco alto', () => expect(riskCount('Alto')).toBe(92));
  it('classifica 83 registros de risco médio', () => expect(riskCount('Médio')).toBe(83));
  it('classifica 30 registros de risco baixo e separa cinco metadados', () => {
    expect(riskCount('Baixo')).toBe(30);
    expect(records.filter(r => r.risk === 'Metadado Modelo IA')).toHaveLength(5);
  });
  it('usa a série real de 41 anos e os valores de 2025', () => {
    expect(history).toHaveLength(41);
    expect(history.at(-1)).toMatchObject({ year: 2025, garimpo: 278000, industrial: 115000, share: 70.74 });
  });
  it('recorta 2020–2025 sem interpolar e filtra séries por risco', () => {
    const rows = filteredHistory(2020, 'Alto');
    expect(rows).toHaveLength(6);
    expect(rows[0]).toMatchObject({ year: 2020, garimpo: 106600, industrial: null });
  });
  it('preserva a área Kayapó de 13.790 ha', () => expect(territoryData('area', 'Todos').find(r => r.id === 'PROT_124')?.value).toBe(13790));
  it('exibe 658 e 255 pistas nos polos e 21 em Munduruku', () => expect(territoryData('runways', 'Todos').map(r => r.value)).toEqual([658, 255, 47, 30, 21]));
  it('exclui territórios de risco alto do filtro baixo', () => expect(territoryData('area', 'Baixo')).toHaveLength(0));
  it('mantém a razão RMAP 219/245 no recorte solicitado', () => {
    expect(records.find(r => r.id === 'DELL_171')?.value).toBe(219);
    expect(records.find(r => r.id === 'DELL_170')?.value).toBe(245);
  });
});

describe('Apresentação Antes vs. Depois', () => {
  it('exposição a risco alto é 92/210 = 43,8%', () => expect(highRiskShare.toFixed(1)).toBe('43.8'));
  it('top 5 áreas protegidas na ordem pedida', () => expect(protectedTop5('Todos').map(r => r.value)).toEqual([34740, 13790, 5460, 4150, 3270]));
  it('mantém exatamente três indicadores atuais e três projetados', () => {
    expect(focusKpis.filter(kpi => kpi.scenario === 'atual').map(kpi => kpi.value)).toEqual(['89,4', '43,8', '70,7']);
    expect(focusKpis.filter(kpi => kpi.scenario === 'projetado').map(kpi => kpi.value)).toEqual(['100', '4,2', '0']);
  });
  it('projeta governança em 100%, 96,5% e 100%', () => {
    expect(projection.map(row => [row.atual, row.projetado])).toEqual([[89.4, 100], [24, 96.5], [56.2, 100]]);
  });
  it('distribui a base atual em 43,8%, 39,5%, 14,3% e 2,4%', () => {
    expect(riskDistribution[0]).toMatchObject({ alto: 43.8, medio: 39.5, baixo: 14.3, metadados: 2.4 });
  });
  it('reclassifica a base projetada em 4,2%, 18,8% e 77,0%', () => {
    expect(riskDistribution[1]).toMatchObject({ alto: 4.2, medio: 18.8, baixo: 77 });
  });
});
