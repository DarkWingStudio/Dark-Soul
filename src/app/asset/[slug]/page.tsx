import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, ExternalLink, ShieldCheck, Play, ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import AssetCard from "@/components/cards/AssetCard";
import { mockAssets } from "@/data/assets";

export function generateStaticParams() {
  return mockAssets.map((asset) => ({
    slug: asset.slug,
  }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AssetPage({ params }: Props) {
  const resolvedParams = await params;
  const asset = mockAssets.find((a) => a.slug === resolvedParams.slug);

  if (!asset) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <Link href="/explore" className="inline-flex items-center gap-2 text-muted hover:text-text mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Explore
      </Link>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left/Main: Visual */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-surface border border-white/10 shadow-[var(--shadow-glow)]">
            <Image
              src={asset.preview}
              alt={asset.title}
              fill
              className="object-contain"
              priority
            />
            {asset.type === "video" && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <button className="bg-primary/80 hover:bg-primary p-4 rounded-full text-white backdrop-blur-md transition-all transform hover:scale-110">
                  <Play className="w-10 h-10 fill-current" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Details & Actions */}
        <div className="space-y-8">
          <div>
            <div className="flex gap-2 mb-4">
              {asset.premium && <Badge variant="premium">Premium</Badge>}
              <Badge variant="outline" className="border-white/10">{asset.type.toUpperCase()}</Badge>
            </div>
            
            <h1 className="text-3xl font-bold text-text mb-2">{asset.title}</h1>
            <p className="text-muted flex items-center gap-2">
              By <span className="text-primary font-medium">{asset.creator}</span>
              {asset.premium && <ShieldCheck className="w-4 h-4 text-accent" />}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface border border-white/5 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted mb-1">Resolution</p>
                <p className="font-medium text-text">{asset.resolution}</p>
              </div>
              <div>
                <p className="text-xs text-muted mb-1">Downloads</p>
                <p className="font-medium text-text">{asset.downloads}</p>
              </div>
              {asset.duration && (
                <div>
                  <p className="text-xs text-muted mb-1">Duration</p>
                  <p className="font-medium text-text">{asset.duration}</p>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-white/10">
              {asset.premium ? (
                <div className="space-y-4">
                  <p className="text-sm text-muted">This is a premium asset. Support the creator on Ko-fi to download the original file.</p>
                  <Button className="w-full p-0 overflow-hidden" size="lg">
                    <a href={asset.kofiUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center w-full h-full">
                      Buy on Ko-fi <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              ) : (
                <Button className="w-full" size="lg">
                  <Download className="w-4 h-4 mr-2" /> Download Free
                </Button>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {asset.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-sm text-muted border border-white/10">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* More like this */}
      <div className="mt-24 pt-12 border-t border-white/10">
        <h2 className="text-2xl font-bold text-text mb-8">More like this</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockAssets.filter(a => a.id !== asset.id).slice(0, 4).map((relatedAsset) => (
            <AssetCard key={relatedAsset.id} asset={relatedAsset} />
          ))}
        </div>
      </div>
    </div>
  );
}
