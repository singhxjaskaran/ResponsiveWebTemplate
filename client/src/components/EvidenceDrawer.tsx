import { useReportStore } from '../stores/reportStore';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { X, Download, Eye, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

export function EvidenceDrawer() {
  const { selectedClause, evidenceDrawerOpen, setEvidenceDrawerOpen } = useReportStore();
  const { toast } = useToast();

  const { data: evidence } = useQuery({
    queryKey: ['/api/evidence', selectedClause?.clauseId],
    enabled: !!selectedClause?.clauseId,
  });

  const handleDownload = async () => {
    if (!selectedClause?.evidence) return;

    try {
      const response = await apiRequest('GET', `/api/signedUrl?key=evidence/${selectedClause.evidence}`);
      const data = await response.json();
      
      // Open the signed URL in a new tab
      window.open(data.signedUrl, '_blank');
      
      toast({
        title: "Download Started",
        description: "Evidence file download initiated",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Unable to download evidence file",
        variant: "destructive",
      });
    }
  };

  const handlePreview = () => {
    toast({
      title: "Preview",
      description: "Evidence preview functionality would open here",
    });
  };

  if (!evidenceDrawerOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setEvidenceDrawerOpen(false)}>
      <div 
        className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Evidence Details</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEvidenceDrawerOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {selectedClause && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Clause ID
                </label>
                <p className="text-sm text-slate-900 font-mono bg-slate-50 p-2 rounded">
                  {selectedClause.clauseId}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Clause Description
                </label>
                <p className="text-sm text-slate-900 bg-slate-50 p-2 rounded">
                  {selectedClause.label}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Evidence File
                </label>
                <div className="bg-slate-50 p-3 rounded-md">
                  {selectedClause.evidence ? (
                    <>
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-slate-500" />
                        <span className="text-sm font-medium">{selectedClause.evidence}</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Last modified: 2024-12-01
                      </p>
                    </>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-500 italic">Not attached</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Actions
                </label>
                <div className="space-y-2">
                  {selectedClause.evidence ? (
                    <>
                      <Button
                        onClick={handleDownload}
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Evidence
                      </Button>
                      <Button
                        onClick={handlePreview}
                        variant="outline"
                        className="w-full"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </>
                  ) : (
                    <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded-md">
                      No evidence file available for this clause
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
