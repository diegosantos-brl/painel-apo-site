import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Bar, BarChart, CartesianGrid, Cell, LabelList, Line, LineChart, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { focusKpis, history, number, projection, protectedTop5, riskDistribution } from '@/data/dashboard';
import apoMarkUrl from '@/assets/apo-mark.png';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'APÓ | Inteligência Preditiva ESG na Cadeia 3TG' },
    { name: 'description', content: 'Apresentação executiva APÓ: diagnóstico atual e impacto projetado da inteligência preditiva na cadeia mineral 3TG da Dell Technologies.' },
    { property: 'og:title', content: 'APÓ | Inteligência Preditiva ESG na Cadeia 3TG' },
    { property: 'og:description', content: 'Antes e depois da IA APÓ: riscos ambientais, rastreabilidade e governança na origem mineral.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const axisTick = { fill: 'var(--muted-foreground)', fontSize: 16, fontWeight: 600 };
const percent = (value: number) => `${number(value)}%`;

function ChartLegend({ items }: { items: { label: string; className: string }[] }) {
  return <div className="chart-legend">{items.map(item => <span key={item.label}><i className={item.className} />{item.label}</span>)}</div>;
}

type RiskLabelProps = { x?: number; y?: number; width?: number; height?: number; value?: number; color: string; light?: boolean };
function RiskSegmentLabel({ x, y, width, height, value, color, light = false }: RiskLabelProps) {
  if (x == null || y == null || width == null || height == null || value == null) return null;
  const outside = height < 30;
  return <text
    x={outside ? x + width + 10 : x + width / 2}
    y={y + height / 2 + 5}
    textAnchor={outside ? 'start' : 'middle'}
    fill={outside ? color : light ? 'var(--primary)' : 'var(--primary-foreground)'}
    stroke="var(--card)"
    strokeWidth={outside ? 4 : 0}
    style={{ paintOrder: 'stroke' }}
    fontSize={16}
    fontWeight={800}
  >{percent(value)}</text>;
}

function Index() {
  const [scenario, setScenario] = useState<'atual' | 'projetado'>('atual');
  const territories = protectedTop5('Todos');
  const currentKpis = focusKpis.filter(kpi => kpi.scenario === 'atual');
  const projectedKpis = focusKpis.filter(kpi => kpi.scenario === 'projetado');

  return <main className="presentation-shell">
    <header className="presentation-header">
      <img src={apoMarkUrl} alt="APÓ — Análise Socioambiental" width={64} height={64} className="presentation-logo" />
      <div className="presentation-title">
        <h1>APÓ · Inteligência Preditiva ESG na Cadeia 3TG <span>(Dell Technologies)</span></h1>
        <p>Mitigação preventiva de riscos ambientais e jurídicos na origem mineral <strong>(Antes vs. Depois da IA)</strong></p>
      </div>
      <div className="scenario-switch" role="group" aria-label="Cenário do painel">
        <Button variant="segment" className="scenario-switch-before" data-active={scenario === 'atual'} aria-pressed={scenario === 'atual'} aria-controls="scenario-current" onClick={() => setScenario('atual')}>Antes</Button>
        <Button variant="segment" className="scenario-switch-after" data-active={scenario === 'projetado'} aria-pressed={scenario === 'projetado'} aria-controls="scenario-projected" onClick={() => setScenario('projetado')}>Depois</Button>
      </div>
    </header>

    <div className="scenario-grid scenario-grid-switchable">
      <section id="scenario-current" hidden={scenario !== 'atual'} className="scenario scenario-current" aria-labelledby="current-title">
        <div className="scenario-heading">
          <h2 id="current-title">CENÁRIO ATUAL</h2>
          <span>Antes da APÓ</span>
        </div>
        <div className="kpi-grid">
          {currentKpis.map(kpi => <article className="kpi-card" key={kpi.title}>
            <div className="kpi-value">{kpi.value}{kpi.unit && <span>{kpi.unit}</span>}</div>
            <h3>{kpi.title}</h3>
            <p>{kpi.caption}</p>
          </article>)}
        </div>

        <div className="scenario-charts">
          <article className="chart-panel">
            <div className="chart-panel-header">
              <div className="chart-heading"><h2>Garimpo vs. Mineração Industrial</h2><span>1985–2025</span></div>
              <ChartLegend items={[{ label: 'Garimpo · 278 mil ha', className: 'swatch-current' }, { label: 'Industrial · 115 mil ha', className: 'swatch-primary' }, { label: 'Virada · 2020', className: 'swatch-turning' }]} />
            </div>
            <div className="chart-body"><ResponsiveContainer width="100%" height="100%"><LineChart data={history} margin={{ top: 28, right: 18, left: 2, bottom: 2 }}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 6" />
              <XAxis dataKey="year" type="number" domain={[1985, 2025]} ticks={[1985, 1995, 2005, 2015, 2025]} tick={axisTick} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={value => value === 0 ? '0' : `${value / 1000} mil`} domain={[0, 300000]} ticks={[0, 150000, 300000]} axisLine={false} tickLine={false} width={72} tick={axisTick} />
              <ReferenceLine x={2020} stroke="var(--copper)" strokeDasharray="5 5" />
              <Line dataKey="garimpo" name="Garimpo" stroke="var(--copper)" strokeWidth={4} dot={false} isAnimationActive={false} />
              <Line dataKey="industrial" name="Industrial" stroke="var(--primary)" strokeWidth={4} dot={false} isAnimationActive={false} />
            </LineChart></ResponsiveContainer></div>
          </article>

          <article className="chart-panel">
            <div className="chart-panel-header"><div className="chart-heading"><h2>Áreas Protegidas sob Pressão</h2><span>hectares</span></div></div>
            <div className="chart-body"><ResponsiveContainer width="100%" height="100%"><BarChart layout="vertical" data={territories} margin={{ left: 0, right: 68, top: 4, bottom: 4 }} barSize={22}>
              <CartesianGrid horizontal={false} stroke="var(--border)" strokeDasharray="4 6" />
              <XAxis type="number" domain={[0, 40000]} hide />
              <YAxis dataKey="label" type="category" interval={0} width={164} axisLine={false} tickLine={false} tick={{ fill: 'var(--foreground)', fontSize: 16, fontWeight: 600 }} />
              <Bar dataKey="value" name="Área garimpada" radius={[0, 5, 5, 0]} isAnimationActive={false}>
                {territories.map((row, index) => <Cell key={row.id} fill={index < 2 ? 'var(--copper)' : 'var(--sage)'} />)}
                <LabelList dataKey="value" position="right" formatter={(value: number) => number(value)} fill="var(--foreground)" fontSize={16} fontWeight={700} />
              </Bar>
            </BarChart></ResponsiveContainer></div>
          </article>
        </div>
      </section>

      <section id="scenario-projected" hidden={scenario !== 'projetado'} className="scenario scenario-projected" aria-labelledby="projected-title">
        <div className="scenario-heading">
          <h2 id="projected-title">CENÁRIO PROJETADO</h2>
          <span>Depois da APÓ · 1–2 anos</span>
        </div>
        <div className="kpi-grid">
          {projectedKpis.map(kpi => <article className="kpi-card" key={kpi.title}>
            <div className="kpi-value">{kpi.value}{kpi.unit && <span>{kpi.unit}</span>}</div>
            <h3>{kpi.title}</h3>
            <p>{kpi.caption}</p>
          </article>)}
        </div>

        <div className="scenario-charts">
          <article className="chart-panel">
            <div className="chart-panel-header">
              <div className="chart-heading"><h2>Evolução da Governança</h2><span>Antes → Depois</span></div>
              <ChartLegend items={[{ label: 'Antes', className: 'swatch-current' }, { label: 'Depois', className: 'swatch-projected' }]} />
            </div>
            <div className="chart-body"><ResponsiveContainer width="100%" height="100%"><BarChart data={projection} margin={{ top: 28, right: 12, left: 0, bottom: 2 }} barGap={8}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 6" />
              <XAxis dataKey="metric" tick={axisTick} axisLine={false} tickLine={false} interval={0} />
              <YAxis domain={[0, 100]} ticks={[0, 50, 100]} tickFormatter={value => `${value}%`} axisLine={false} tickLine={false} width={56} tick={axisTick} />
              <Bar dataKey="atual" name="Antes" fill="var(--copper)" radius={[5, 5, 0, 0]} isAnimationActive={false}>
                <LabelList dataKey="atual" position="top" formatter={percent} fill="var(--foreground)" fontSize={16} fontWeight={700} />
              </Bar>
              <Bar dataKey="projetado" name="Depois" fill="var(--emerald)" radius={[5, 5, 0, 0]} isAnimationActive={false}>
                <LabelList dataKey="projetado" position="top" formatter={percent} fill="var(--foreground)" fontSize={16} fontWeight={700} />
              </Bar>
            </BarChart></ResponsiveContainer></div>
          </article>

          <article className="chart-panel">
            <div className="chart-panel-header">
              <div className="chart-heading"><h2>Distribuição de Risco · 210 elos</h2><span>Reclassificação</span></div>
              <ChartLegend items={[{ label: 'Alto', className: 'swatch-current' }, { label: 'Médio', className: 'swatch-medium' }, { label: 'Baixo', className: 'swatch-projected' }, { label: 'Metadados · 2,4%', className: 'swatch-metadata' }]} />
            </div>
            <div className="chart-body"><ResponsiveContainer width="100%" height="100%"><BarChart data={riskDistribution} margin={{ top: 30, right: 24, left: 0, bottom: 2 }} barSize={104}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 6" />
              <XAxis dataKey="cenario" tick={{ fill: 'var(--foreground)', fontSize: 16, fontWeight: 700 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} ticks={[0, 50, 100]} tickFormatter={value => `${value}%`} axisLine={false} tickLine={false} width={56} tick={axisTick} />
              <Bar dataKey="baixo" name="Baixo" stackId="risco" fill="var(--emerald)" isAnimationActive={false}>
                <LabelList dataKey="baixo" content={<RiskSegmentLabel color="var(--emerald)" />} />
              </Bar>
              <Bar dataKey="medio" name="Médio" stackId="risco" fill="var(--sage)" isAnimationActive={false}>
                <LabelList dataKey="medio" content={<RiskSegmentLabel color="var(--primary)" light />} />
              </Bar>
              <Bar dataKey="metadados" name="Metadados" stackId="risco" fill="var(--muted-foreground)" isAnimationActive={false} />
              <Bar dataKey="alto" name="Alto" stackId="risco" fill="var(--copper)" radius={[5, 5, 0, 0]} isAnimationActive={false}>
                <LabelList dataKey="alto" position="top" formatter={percent} fill="var(--copper)" fontSize={16} fontWeight={800} />
              </Bar>
            </BarChart></ResponsiveContainer></div>
          </article>
        </div>
      </section>
    </div>

    <footer className="technical-footer">Metodologia: Tratamento em Python + Modelo Preditivo (Random Forest / XGBoost) cruzando coordenadas das 245 fundições (Dell Form SD) com alertas MapBiomas, ANM e MPF.</footer>
  </main>;
}
