import Image from "next/image";
import Link from "next/link";
import { Play, Download, ExternalLink } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Asset } from "@/data/assets";

interface AssetCardProps {
  asset: Asset;
}

export default function AssetCard({ asset }: AssetCardProps) {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-card border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--shadow-glow)] flex flex-col hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-surface">
        <Image
          src={asset.preview}
          alt={asset.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {asset.premium && <Badge variant="premium">Premium</Badge>}
          <Badge variant="default">{asset.type.toUpperCase()}</Badge>
        </div>
        
        <div className="absolute top-3 right-3">
          <Badge variant="outline" className="bg-black/50 backdrop-blur-md border-white/10">{asset.resolution}</Badge>
        </div>

        {/* Video Play Icon Overlay */}
        {asset.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-primary/80 p-3 rounded-full text-white backdrop-blur-sm shadow-[var(--shadow-glow)]">
              <Play className="w-8 h-8 fill-current" />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-lg text-text mb-1 truncate">{asset.title}</h3>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {asset.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs text-muted">#{tag}</span>
          ))}
        </div>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-sm text-muted flex items-center gap-1">
            <Download className="w-4 h-4" /> {asset.downloads}
          </span>
          
          {asset.premium ? (
            <a href={asset.kofiUrl} target="_blank" rel="noreferrer" className="inline-block">
              <Button size="sm" variant="primary" type="button">
                Get on Ko-fi <ExternalLink className="w-3 h-3 ml-1" />
              </Button>
            </a>
          ) : (
            <Link href={"/asset/${asset.slug}"}>
              <Button size="sm" variant="secondary" type="button">
                View
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
