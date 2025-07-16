import { QuickWin } from '@shared/schema';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface WinsTableProps {
  wins: QuickWin[];
}

export function WinsTable({ wins }: WinsTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Action</TableHead>
            <TableHead className="w-24">Effort</TableHead>
            <TableHead className="w-32">Owner</TableHead>
            <TableHead className="w-48">Value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {wins.map((win, index) => (
            <TableRow key={win.id}>
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell>{win.action}</TableCell>
              <TableCell>{win.effort}</TableCell>
              <TableCell>{win.owner}</TableCell>
              <TableCell className="text-emerald-600 font-medium">{win.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
