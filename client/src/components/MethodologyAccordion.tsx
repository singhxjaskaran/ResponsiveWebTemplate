import { Methodology } from '@shared/schema';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface MethodologyAccordionProps {
  methodology: Methodology;
}

export function MethodologyAccordion({ methodology }: MethodologyAccordionProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="tools">
        <AccordionTrigger className="px-6 py-4 text-lg font-semibold text-slate-900">
          Tool Versions
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <div className="space-y-2">
            {methodology.scanners.map((scanner, index) => {
              const [name, version] = scanner.split(' ');
              return (
                <div key={index} className="flex items-center justify-between py-2 px-4 bg-slate-50 rounded-md">
                  <span className="font-mono text-sm">{name}</span>
                  <span className="text-sm text-slate-600">{version}</span>
                </div>
              );
            })}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="scripts">
        <AccordionTrigger className="px-6 py-4 text-lg font-semibold text-slate-900">
          Data Handling Scripts
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <div className="space-y-2">
            {methodology.scripts.map((script, index) => (
              <div key={index} className="py-2 px-4 bg-slate-50 rounded-md">
                <span className="font-mono text-sm">{script}</span>
                <p className="text-xs text-slate-600 mt-1">
                  {script === 'evidence-pull.sh' 
                    ? 'Automated evidence collection from cloud APIs'
                    : 'Integrity verification for collected artifacts'
                  }
                </p>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="checksums">
        <AccordionTrigger className="px-6 py-4 text-lg font-semibold text-slate-900">
          Checksum Verification
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <div className="space-y-2">
            {methodology.checksumList.map((checksum, index) => (
              <div key={index} className="py-2 px-4 bg-slate-50 rounded-md">
                <div className="font-mono text-xs break-all">{checksum}</div>
                <p className="text-xs text-slate-600 mt-1">
                  {index === 0 ? 'aws-asset-123.pdf' : 'zap-scan-456.html'}
                </p>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
