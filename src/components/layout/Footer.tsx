import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-surface/50 py-12 mt-20">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2">
            <span className="text-2xl">✨</span> DarkWing
          </Link>
          <p className="text-sm text-muted">
            Premium anime wallpapers, live backgrounds, and custom stickers for your digital spaces.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-text mb-4">Explore</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/wallpapers" className="hover:text-primary transition-colors">Wallpapers</Link></li>
            <li><Link href="/videos" className="hover:text-primary transition-colors">Live Videos</Link></li>
            <li><Link href="/stickers" className="hover:text-primary transition-colors">Stickers</Link></li>
            <li><Link href="/freebies" className="hover:text-primary transition-colors">Freebies</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-text mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-text mb-4">Connect</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Ko-fi</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 mt-12 pt-8 border-t border-white/10 text-center text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} DarkWingStudio. All rights reserved.</p>
      </div>
    </footer>
  );
}
