import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-white py-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <span className="material-symbols-outlined text-base">school</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">EduMaster</h2>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-8 text-sm font-bold text-[#49699c]">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Help Center
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Sitemap
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <button className="flex h-11 w-11 items-center justify-center rounded-full border border-card-border hover:text-primary hover:border-primary transition-all">
              <span className="material-symbols-outlined">public</span>
            </button>
            <button className="flex h-11 w-11 items-center justify-center rounded-full border border-card-border hover:text-primary hover:border-primary transition-all">
              <span className="material-symbols-outlined">alternate_email</span>
            </button>
          </div>
        </div>

        <div className="mt-12 text-center text-xs font-bold uppercase tracking-widest text-[#49699c]">
          © 2024 EduMaster LMS Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
