
function Stats() {
  const stats = [
    { value: '50K+', label: 'Active Users' },
    { value: '200+', label: 'Premium Tools' },
    { value: '4.9', label: 'Rating' },
  ]

  return (
    <section className="w-full border-b-[3px] bg-gradient-to-r from-[#5728ed] to-[#a000f5]">
      <div className="mx-auto grid w-[90%] max-w-5xl grid-cols-3 py-6 sm:py-8">

        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center justify-center ${
              index !== 2 ? 'border-r border-white/25' : ''
            }`}
          >
            <h2 className="text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
              {stat.value}
            </h2>

            <p className="mt-1.5 text-[10px] font-medium text-white/75 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  )
}

export default Stats
