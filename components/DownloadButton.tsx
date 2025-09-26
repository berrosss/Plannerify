import React from 'react';
import type { KeywordPlan, KeywordPlannerResult } from '../types';
import DownloadIcon from './icons/DownloadIcon';

interface DownloadButtonProps {
  data: KeywordPlannerResult;
  filename: string;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({ data, filename }) => {
  const convertToCSV = (resultData: KeywordPlannerResult): string => {
    const headers = [
      'Keyword',
      'Avg. Monthly Searches',
      'Competition',
      'Competition Index',
      'Top of Page Bid (Low Range)',
      'Top of Page Bid (High Range)',
      'Type',
    ];

    const createRow = (row: KeywordPlan, type: 'Provided' | 'Idea') =>
      [
        `"${row.keyword.replace(/"/g, '""')}"`,
        row.avgMonthlySearches,
        row.competition.level,
        row.competition.index,
        row.lowBid,
        row.highBid,
        type,
      ].join(',');

    const providedRows = resultData.providedKeywords.map(row => createRow(row, 'Provided'));
    const ideaRows = resultData.keywordIdeas.map(row => createRow(row, 'Idea'));

    return [headers.join(','), ...providedRows, ...ideaRows].join('\n');
  };

  const handleDownload = () => {
    if (!data) return;
    const csvString = convertToCSV(data);
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-300 dark:focus:ring-green-800"
    >
      <DownloadIcon />
      Download CSV
    </button>
  );
};

export default DownloadButton;
