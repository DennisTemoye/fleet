import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xs transform -skew-x-12">
                <span className="skew-x-12">C</span>
              </div>
              <span className="font-bold text-lg tracking-tight">CODERA</span>
            </Link>
            <p className="text-zinc-500 max-w-sm leading-relaxed mb-6">
              The complete operating system for modern fleets. We help businesses track, manage, and optimize their logistics operations efficiently.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 bg-zinc-200 rounded-full hover:bg-black transition-colors cursor-pointer" />
              <div className="w-8 h-8 bg-zinc-200 rounded-full hover:bg-black transition-colors cursor-pointer" />
              <div className="w-8 h-8 bg-zinc-200 rounded-full hover:bg-black transition-colors cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-black mb-4">Product</h3>
            <ul className="space-y-3 text-sm text-zinc-600">
              <li><Link href="/products" className="hover:text-black transition-colors">Features</Link></li>
              <li><Link href="/products" className="hover:text-black transition-colors">Integrations</Link></li>
              <li><Link href="/products" className="hover:text-black transition-colors">Pricing</Link></li>
              <li><Link href="/products" className="hover:text-black transition-colors">API</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-black mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-zinc-600">
              <li><Link href="/about" className="hover:text-black transition-colors">About Us</Link></li>
              <li><Link href="/about" className="hover:text-black transition-colors">Careers</Link></li>
              <li><Link href="/about" className="hover:text-black transition-colors">Blog</Link></li>
              <li><Link href="#contact" className="hover:text-black transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-black mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-zinc-600">
              <li><Link href="#" className="hover:text-black transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Status</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-zinc-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Codera Inc. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-zinc-500 font-medium">
             <Link href="#" className="hover:text-black">Privacy</Link>
             <Link href="#" className="hover:text-black">Terms</Link>
             <Link href="#" className="hover:text-black">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
