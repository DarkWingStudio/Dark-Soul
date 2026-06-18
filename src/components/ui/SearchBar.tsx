import { Search } from "lucide-react";

type SearchBarProps = React.InputHTMLAttributes<HTMLInputElement>;

export default function SearchBar({ className, ...props }: SearchBarProps) {
  return (
    <div className={"relative flex items-center w-full ${className || ''}"}>
      <Search className="absolute left-4 w-5 h-5 text-muted" />
      <input
        type="text"
        placeholder="Search for wallpapers, videos, stickers..."
        className="w-full bg-surface border border-white/10 rounded-full py-3 pl-12 pr-4 text-text placeholder:text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
        {...props}
      />
    </div>
  );
}
