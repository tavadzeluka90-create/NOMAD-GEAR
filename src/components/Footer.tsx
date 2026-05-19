import { ShoppingBag, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sage-900 text-offwhite py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24 mb-24">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-offwhite rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-sage-900 w-6 h-6" />
              </div>
              <span className="text-xl font-display font-bold tracking-tight">
                NOMAD GEAR
              </span>
            </div>
            <p className="text-offwhite/60 leading-relaxed mb-8 max-w-xs">
              Premium outdoor equipment rental. Bringing professional gear to every adventurer.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-offwhite/20 flex items-center justify-center hover:bg-offwhite hover:text-sage-900 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Collections', 'Destinations', 'Membership'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-offwhite/60 hover:text-offwhite transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <span className="text-offwhite/40 block text-xs uppercase tracking-widest mb-1">Phone</span>
                <a href="tel:+15550000000" className="text-offwhite/80 hover:text-offwhite transition-colors text-sm">+1 (555) 123-4567</a>
              </li>
              <li>
                <span className="text-offwhite/40 block text-xs uppercase tracking-widest mb-1">Email</span>
                <a href="mailto:nomadgear.adventure@gmail.com" className="text-offwhite/80 hover:text-offwhite transition-colors text-sm">nomadgear.adventure@gmail.com</a>
              </li>
              <li>
                <span className="text-offwhite/40 block text-xs uppercase tracking-widest mb-1">Skype</span>
                <a href="skype:nomad.gear?chat" className="text-offwhite/80 hover:text-offwhite transition-colors text-sm">nomad.gear</a>
              </li>
              <li>
                <span className="text-offwhite/40 block text-xs uppercase tracking-widest mb-1">Location</span>
                <p className="text-offwhite/80 text-sm">Svaneti region, Georgia</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-offwhite/10 gap-6">
          <p className="text-offwhite/40 text-xs">
            © 2026 Nomad Gear Rental Platform. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-offwhite/40 text-xs hover:text-offwhite transition-colors">Privacy Policy</a>
            <a href="#" className="text-offwhite/40 text-xs hover:text-offwhite transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
