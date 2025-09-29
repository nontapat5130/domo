import React from 'react';
import type { ReadingSettings } from '../types';

interface ReadingPanelProps {
  content: string;
  isLoading: boolean;
  error: string | null;
  settings: ReadingSettings;
}

const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-6 bg-gray-700 rounded w-3/4"></div>
      <div className="space-y-3">
        <div className="h-4 bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-700 rounded w-5/6"></div>
      </div>
       <div className="space-y-3">
        <div className="h-4 bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-700 rounded w-1/2"></div>
        <div className="h-4 bg-gray-700 rounded"></div>
      </div>
      <div className="space-y-3">
        <div className="h-4 bg-gray-700 rounded w-5/6"></div>
        <div className="h-4 bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-700 rounded"></div>
      </div>
    </div>
  );
};


export const ReadingPanel: React.FC<ReadingPanelProps> = ({ content, isLoading, error, settings }) => {
  const containerStyle = {
    fontSize: `${settings.fontSize}px`,
    lineHeight: settings.lineHeight,
  };

  const fontFamilyClass = settings.fontFamily === 'serif' ? 'font-serif' : 'font-sans';

  return (
    <div className="max-w-3xl mx-auto w-full">
      {isLoading && <LoadingSkeleton />}
      {error && <div className="text-center text-red-400 p-8 bg-red-900/20 rounded-lg animate-fade-in">{error}</div>}
      {!isLoading && !error && (
        <article
          style={containerStyle}
          className={`text-gray-300 prose prose-invert prose-p:text-gray-300 max-w-none whitespace-pre-line ${fontFamilyClass} animate-fade-in transition-all duration-300`}
        >
          {content}
        </article>
      )}
    </div>
  );
};