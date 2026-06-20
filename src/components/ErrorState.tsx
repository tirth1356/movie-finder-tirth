interface ErrorStateProps {
  onRetry: () => void;
}

export default function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-red-500 mb-4 text-lg">Failed to load movies. Please try again.</p>
      <button 
        onClick={onRetry}
        className="px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
      >
        Retry
      </button>
    </div>
  );
}
