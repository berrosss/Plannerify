
import React from 'react';
import type { KeywordPlan, CompetitionLevel } from '../types';

interface ResultsTableProps {
  data: KeywordPlan[];
}

const competitionColorMap: Record<CompetitionLevel, string> = {
  Low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  Medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  High: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

const getCompetitionBarColor = (level: CompetitionLevel): string => {
  switch (level) {
    case 'Low': return 'bg-green-500';
    case 'Medium': return 'bg-yellow-500';
    case 'High': return 'bg-red-500';
    default: return 'bg-gray-500';
  }
};

const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 shadow-md rounded-lg">
      <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-300">
          <tr>
            <th scope="col" className="px-6 py-3 min-w-[250px]">Keyword</th>
            <th scope="col" className="px-6 py-3 text-right">Avg. Monthly Searches</th>
            <th scope="col" className="px-6 py-3 min-w-[150px]">Competition</th>
            <th scope="col" className="px-6 py-3 text-right">Top of Page Bid (Low)</th>
            <th scope="col" className="px-6 py-3 text-right">Top of Page Bid (High)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600/50 transition-colors duration-150">
              <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                {item.keyword}
              </th>
              <td className="px-6 py-4 text-right">{item.avgMonthlySearches}</td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${competitionColorMap[item.competition.level]}`}>
                        {item.competition.level}
                      </span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">({item.competition.index})</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-full" title={`Competition Index: ${item.competition.index}/100`}>
                      <div
                        className={`${getCompetitionBarColor(item.competition.level)} h-2 rounded-full`}
                        style={{ width: `${item.competition.index}%` }}
                      ></div>
                    </div>
                </div>
              </td>
              <td className="px-6 py-4 text-right">{formatCurrency(item.lowBid)}</td>
              <td className="px-6 py-4 text-right">{formatCurrency(item.highBid)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResultsTable;
