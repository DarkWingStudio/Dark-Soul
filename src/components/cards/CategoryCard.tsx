import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  title: string;
  count: string;
  image: string;
  href: string;
  className?: string;
}

export default function CategoryCard({ title, count, image, href, className }: CategoryCardProps) {
  return (
    <Link href={href} className={cn("group block relative overflow-hidden rounded-2xl aspect-[4/3] bg-card border border-white/5 hover:border-primary/50 transition-all duration-300", className)}>
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      
      <div className="absolute bottom-0 left-0 w-full p-6 backdrop-blur-sm border-t border-white/10 bg-black/20 transform translate-y-2 group-hover:translate-y-0 transition-transform">
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <p className="text-sm text-primary">{count} Assets</p>
      </div>
    </Link>
  );
}
