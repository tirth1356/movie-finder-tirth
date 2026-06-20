interface EmptyStateProps {
  query?: string;
}

export default function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {query ? (
        <p className="text-gray-400 text-lg">
          No movies found for '{query}'. Try another search.
        </p>
      ) : (
        <p className="text-gray-400 text-lg">
          No movies found.
        </p>
      )}
    </div>
  );
}
