import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 mb-20">
      <div className="rounded-[32px] bg-primary px-8 py-20 text-center text-white lg:px-24 lg:py-28 shadow-hero-btn">
        <h2 className="mb-8 text-4xl font-extrabold lg:text-5xl leading-tight">
          Ready to Start Your Journey?
        </h2>
        <p className="mx-auto mb-12 max-w-[640px] text-xl text-white/90">
          Join thousands of students and transform your career with our industry-leading courses and expert-led mentorship programs.
        </p>
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          <Link href="/register">
            <button className="flex h-[56px] items-center justify-center rounded-xl bg-white px-10 text-base font-extrabold text-primary shadow-xl hover:translate-y-[-2px] transition-all duration-300">
              Get Started for Free
            </button>
          </Link>
          <button className="flex h-[56px] items-center justify-center rounded-xl border-2 border-white/40 px-10 text-base font-extrabold text-white hover:bg-white/10 transition-all duration-300">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
}
