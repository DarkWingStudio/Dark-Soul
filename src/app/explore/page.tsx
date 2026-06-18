import SearchBar from "@/components/ui/SearchBar";
import AssetCard from "@/components/cards/AssetCard";
import { mockAssets } from "@/data/assets";

export default function ExplorePage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0 space-y-8">
        <div>
          <h3 className="font-semibold text-text mb-4">Category</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> Wallpapers
            </label>
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> Live Videos
            </label>
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> Stickers
            </label>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-text mb-4">Price</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> Free
            </label>
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> Premium
            </label>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-text mb-4">Resolution</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> 4K
            </label>
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> 1440p
            </label>
            <label className="flex items-center gap-2 text-sm text-muted hover:text-text cursor-pointer">
              <input type="checkbox" className="rounded border-white/10 bg-surface text-primary focus:ring-primary/50" /> 1080p
            </label>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <SearchBar className="max-w-md" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted">Sort by:</span>
            <select className="bg-surface border border-white/10 rounded-md px-3 py-1.5 text-sm text-text focus:outline-none focus:border-primary/50">
              <option>Trending</option>
              <option>Newest</option>
              <option>Most Downloaded</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
          {/* Duplicate mock assets for visual density */}
          {mockAssets.map((asset) => (
            <AssetCard key={asset.id + "-copy"} asset={{ ...asset, id: asset.id + "-copy" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
