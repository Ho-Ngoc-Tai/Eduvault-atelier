export default function StatsSection() {
  const stats = [
    { value: '1.2k+', label: 'Premium Courses' },
    { value: '300+', label: 'Expert Mentors' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Expert Support' },
  ];

  return (
    <section className="bg-white border-y border-gray-100 py-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <p className="text-4xl lg:text-5xl font-black text-primary mb-2">{stat.value}</p>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
