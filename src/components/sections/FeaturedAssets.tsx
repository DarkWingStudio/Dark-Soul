import AssetCard from "@/components/cards/AssetCard";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { mockAssets } from "@/data/assets";

export default function FeaturedAssets() {
  return (
    <section className="py-20 bg-surface relative z-10 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-text mb-2">Trending Now</h2>
            <p className="text-muted">Most popular downloads this week</p>
          </div>
          <Link href="/explore">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </div>
    </section>
  );
}
