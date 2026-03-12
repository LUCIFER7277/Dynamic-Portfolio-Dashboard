import React, { useMemo } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel
} from '@tanstack/react-table';
import type { SortingState } from '@tanstack/react-table';
import type { PortfolioRecord } from '../types';
import { ArrowUpDown } from 'lucide-react';

interface PortfolioTableProps {
  data: PortfolioRecord[];
}

const columnHelper = createColumnHelper<PortfolioRecord>();

export const PortfolioTable: React.FC<PortfolioTableProps> = ({ data }) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('particulars', {
        header: 'Stock Name',
        cell: info => <div className="font-medium text-slate-800">{info.getValue()}</div>,
      }),
      columnHelper.accessor('purchasePrice', {
        header: 'Purchase Price',
        cell: info => `₹${info.getValue().toLocaleString()}`,
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('qty', {
        header: 'Qty',
        cell: info => info.getValue().toLocaleString(),
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('investment', {
        header: 'Investment',
        cell: info => `₹${info.getValue().toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('portfolioPercent', {
        header: 'Portfolio (%)',
        cell: info => `${info.getValue()}%`,
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('exchange', {
        header: 'NSE/BSE',
        cell: info => <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">{info.getValue()}</span>,
      }),
      columnHelper.accessor('cmp', {
        header: 'CMP',
        cell: info => {
            const val = info.getValue();
            return val ? `₹${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-';
        },
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('presentValue', {
        header: 'Present Value',
        cell: info => {
            const val = info.getValue();
            return val ? `₹${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-';
        },
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('gainLoss', {
        header: 'Gain/Loss',
        cell: info => {
            const val = info.getValue();
            if (val === null) return '-';
            const isPositive = val >= 0;
            return (
                <div className={`font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? '+' : ''}₹{val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
            )
        },
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('peRatio', {
        header: 'P/E Ratio',
        cell: info => info.getValue() || '-',
        meta: { isNumeric: true }
      }),
      columnHelper.accessor('latestEarnings', {
        header: 'Latest Earnings',
        cell: info => info.getValue() || '-',
        meta: { isNumeric: true }
      }),
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="bg-white rounded-xl shadow border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th 
                    key={header.id} 
                    className={`px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors ${
                      (header.column.columnDef.meta as any)?.isNumeric ? 'text-right' : 'text-left'
                    }`}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className={`flex items-center space-x-1 ${
                        (header.column.columnDef.meta as any)?.isNumeric ? 'justify-end' : 'justify-start'
                    }`}>
                        <span>
                            {header.isPlaceholder
                                ? null
                                : flexRender(
                                    header.column.columnDef.header,
                                    header.getContext()
                                )}
                        </span>
                        {header.column.getCanSort() && (
                            <ArrowUpDown className="w-3 h-3 text-slate-400" />
                        )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, index) => (
              <tr 
                key={row.id} 
                className={`border-b border-slate-50 hover:bg-slate-50/50 transition-colors ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50/20'
                }`}
              >
                {row.getVisibleCells().map(cell => (
                  <td 
                    key={cell.id} 
                    className={`px-6 py-4 whitespace-nowrap ${
                      (cell.column.columnDef.meta as any)?.isNumeric ? 'text-right' : 'text-left'
                    }`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
         <div className="p-8 text-center text-slate-500">
             No portfolio data available.
         </div>
      )}
    </div>
  );
};
