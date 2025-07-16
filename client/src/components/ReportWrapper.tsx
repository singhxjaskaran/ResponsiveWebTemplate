import { useQuery } from '@tanstack/react-query';
import { useReportStore } from '../stores/reportStore';
import { useEffect } from 'react';
import { SideNav } from './SideNav';
import { Section } from './Section';
import { NarrativeCard } from './NarrativeCard';
import { RadialGauge } from './RadialGauge';
import { HeatMapGrid } from './HeatMapGrid';
import { WinsTable } from './WinsTable';
import { RiskPanel } from './RiskPanel';
import { MethodologyAccordion } from './MethodologyAccordion';
import { EvidenceDrawer } from './EvidenceDrawer';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

export function ReportWrapper() {
  const { report, setReport, sideNavOpen, setSideNavOpen } = useReportStore();
  const { toast } = useToast();

  const { data: reportData, isLoading } = useQuery({
    queryKey: ['/api/report/1'],
    enabled: true,
  });

  useEffect(() => {
    if (reportData) {
      setReport(reportData);
    }
  }, [reportData, setReport]);

  const handlePDFExport = async () => {
    try {
      const response = await apiRequest('POST', '/api/exportPDF');
      const data = await response.json();
      
      toast({
        title: "PDF Export Started",
        description: data.message,
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Unable to export PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading report...</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-slate-600">No report data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white grid-texture flex">
      <SideNav />
      
      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSideNavOpen(true)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
              <div>
                <h1 className="text-xl font-bold text-slate-900">{report.title}</h1>
                <p className="text-sm text-slate-600">Radius Synergy - {report.date}</p>
              </div>
            </div>
            <Button onClick={handlePDFExport} className="bg-emerald-600 hover:bg-emerald-700">
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </header>

        {/* Content Sections */}
        <div className="px-6 py-8 space-y-12">
          <Section id="executive" title="Executive Narrative">
            <div className="grid gap-6">
              <NarrativeCard
                title="Mandate Context"
                content={report.executiveNarrative.mandateContext}
                borderColor="border-l-emerald-600"
              />
              <NarrativeCard
                title="Discovered Security Posture"
                content={report.executiveNarrative.discoveredPosture}
                borderColor="border-l-amber-500"
              />
              <NarrativeCard
                title="Leadership Implications"
                content={report.executiveNarrative.leadershipImplications}
                borderColor="border-l-red-500"
              />
            </div>
          </Section>

          <Section id="radar" title="4-Pillar Maturity Radar">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {report.pillarScores.map((pillar, index) => (
                  <RadialGauge
                    key={index}
                    title={pillar.name}
                    score={pillar.score}
                  />
                ))}
              </div>
            </div>
          </Section>

          <Section id="heatmap" title="Clause Coverage Heat-Map">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <HeatMapGrid clauses={report.clauses} />
            </div>
          </Section>

          <Section id="quickwins" title="Top-10 Quick Wins">
            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
              <WinsTable wins={report.quickWins} />
            </div>
          </Section>

          <Section id="risk" title="Risk & Cost Commentary">
            <RiskPanel riskCost={report.riskCost} />
          </Section>

          <Section id="methodology" title="Methodology & Assurance">
            <div className="bg-white rounded-lg border border-slate-200">
              <MethodologyAccordion methodology={report.methodology} />
            </div>
          </Section>
        </div>
      </main>

      <EvidenceDrawer />
    </div>
  );
}
