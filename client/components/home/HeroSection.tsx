import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Left Content */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              Digital Learning Excellence
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0d131c] leading-tight">
              Master New Skills <span className="text-primary">Online</span>
            </h1>
            <p className="max-w-[480px] text-lg leading-relaxed text-[#6b7c93]">
              Access high-quality courses from industry experts. Learn at your own pace from anywhere in the world with our industry-recognized certifications.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/courses">
              <button className="flex h-14 items-center justify-center rounded-xl bg-primary px-8 text-base font-bold text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200">
                Start Learning Now
              </button>
            </Link>
            <Link href="/videos">
              <button className="flex h-14 items-center justify-center gap-2 rounded-xl border-2 border-gray-300 bg-white px-8 text-base font-bold text-gray-700 hover:border-gray-400 hover:-translate-y-0.5 transition-all duration-200">
                <span className="material-symbols-outlined text-xl">play_circle</span>
                View Demo
              </button>
            </Link>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex -space-x-2">
              <div className="h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div className="h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br from-purple-400 to-purple-600"></div>
              <div className="h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br from-pink-400 to-pink-600"></div>
            </div>
            <p className="text-sm text-[#6b7c93]">
              Join <span className="font-bold text-[#0d131c]">50k+ students</span> already learning
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          {/* Background Decoration */}
          <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-blue-50 to-purple-50 -z-10"></div>
          
          {/* Main Card */}
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#f5e6d3] to-[#e8d4c0] p-8 shadow-2xl">
            <div className="aspect-[4/3] w-full flex items-center justify-center">
              {/* Placeholder for illustration - you can replace with actual image */}
              <div className="text-center">
                <div className="w-full h-64 bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl mb-4 flex items-center justify-center">
                  <span className="text-white text-6xl">👨‍💻</span>
                </div>
                <div className="text-sm font-medium text-gray-600">Student Learning</div>
              </div>
            </div>
          </div>

          {/* Floating Stats Card */}
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-xl border border-gray-100 hidden sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                <span className="material-symbols-outlined text-green-600 text-xl">trending_up</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500">Average Salary Growth</p>
                <p className="text-lg font-black text-gray-900">+45% Yearly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
