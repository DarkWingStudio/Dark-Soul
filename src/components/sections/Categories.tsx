import CategoryCard from "@/components/cards/CategoryCard";

const CATEGORIES = [
  {
    title: "Desktop Wallpapers",
    count: "2.4k",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80",
    href: "/wallpapers?type=desktop"
  },
  {
    title: "Mobile Wallpapers",
    count: "1.8k",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    href: "/wallpapers?type=mobile"
  },
  {
    title: "Live Backgrounds",
    count: "500",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80",
    href: "/videos"
  },
  {
    title: "Sticker Packs",
    count: "1.2k",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    href: "/stickers"
  }
];

export default function Categories() {
  return (
    <section className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-text mb-2">Browse by Category</h2>
            <p className="text-muted">Find exactly what you&apos;re looking for</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
