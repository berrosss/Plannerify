import React from 'react';
import SearchIcon from './icons/SearchIcon';

interface KeywordInputFormProps {
  keyword: string;
  setKeyword: (keyword: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const KeywordInputForm: React.FC<KeywordInputFormProps> = ({ keyword, setKeyword, onSubmit, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 bg-white dark:bg-gray-800 shadow-lg rounded-full p-2">
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Enter keywords, separated by commas (e.g., 'digital marketing, seo tools')"
        className="w-full bg-transparent border-none focus:ring-0 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 pl-4 text-lg"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 dark:disabled:bg-blue-800 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800"
      >
        <SearchIcon />
        {isLoading ? 'Generating...' : 'Generate Plan'}
      </button>
    </form>
  );
};

export default KeywordInputForm;
