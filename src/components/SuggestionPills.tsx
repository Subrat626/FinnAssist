
export default function SuggestionPills({ suggestions, onSelect }: { suggestions?: string[]; onSelect: (s: string) => void }) {
  if (!suggestions || suggestions.length === 0) return null;
  return (
    <div className="suggestion-pills">
      {suggestions.map(s => (
        <button key={s} className="pill" onClick={() => onSelect(s)} aria-label={`suggestion-${s}`}>
          {s}
        </button>
      ))}
    </div>
  );
}
