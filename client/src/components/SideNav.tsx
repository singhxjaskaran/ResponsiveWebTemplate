import { useReportStore } from '../stores/reportStore';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigationItems = [
  { id: 'executive', label: 'Executive Narrative' },
  { id: 'radar', label: '4-Pillar Radar' },
  { id: 'heatmap', label: 'Clause Heat-Map' },
  { id: 'quickwins', label: 'Top-10 Quick Wins' },
  { id: 'risk', label: 'Risk & Cost Commentary' },
  { id: 'methodology', label: 'Methodology & Assurance' },
];

export function SideNav() {
  const { sideNavOpen, setSideNavOpen, activeSection, setActiveSection } = useReportStore();

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setSideNavOpen(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {sideNavOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSideNavOpen(false)}
        />
      )}

      {/* Side navigation */}
      <nav
        className={cn(
          "sticky top-0 h-screen w-64 bg-slate-50 border-r border-slate-200 overflow-y-auto transition-transform duration-300 z-50",
          "lg:translate-x-0",
          sideNavOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-lg font-bold text-slate-900">Security Report</h1>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSideNavOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <ul className="space-y-2 text-sm">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleSectionClick(item.id)}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-md transition-colors",
                    activeSection === item.id
                      ? "bg-emerald-100 text-emerald-800 font-medium"
                      : "text-slate-700 hover:bg-slate-200"
                  )}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
