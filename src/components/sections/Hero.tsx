import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Weekly Updates Available
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Elevate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Digital Space
            </span>
          </h1>
          
          <p className="text-lg text-muted max-w-lg">
            Discover premium anime wallpapers, mesmerizing live backgrounds, and custom stickers. Curated for the ultimate aesthetic.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/explore">
              <Button size="lg" className="w-full sm:w-auto">Start Exploring</Button>
            </Link>
            <Link href="/freebies">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">View Freebies</Button>
            </Link>
          </div>

          <div className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-3xl font-bold text-text">5000+</p>
              <p className="text-sm text-muted">Wallpapers</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-text">1000+</p>
              <p className="text-sm text-muted">Stickers</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-text">500+</p>
              <p className="text-sm text-muted">Videos</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-text">100%</p>
              <p className="text-sm text-muted">Premium</p>
            </div>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="relative hidden lg:block aspect-square w-full max-w-lg mx-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl" />
          <Image
            src="https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
            alt="Anime Aesthetic"
            fill
            className="object-cover rounded-2xl border border-white/10 shadow-[var(--shadow-glow-lg)]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
