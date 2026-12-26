import { useState } from "react"

function ToolsCard({ tool, carts, setCarts, total, setTotal }) {
  const [isDisabled, setIsDisabled] = useState(false);

  return (
    <div className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-500/5 sm:p-5">

      {/* Icon & Badge */}
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50">
          <img src={tool.icon} alt={tool.name} className="h-5 w-5" />
        </div>

        {tool.badge && (
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-600">
            {tool.badge}
          </span>
        )}
      </div>

      {/* Tool Information */}
      <div className="mt-4">
        <h3 className="text-base font-bold text-[#191a1f]">
          {tool.name}
        </h3>

        <p className="mt-2 min-h-10 text-xs leading-5 text-gray-500">
          {tool.description}
        </p>
      </div>

      {/* Price */}
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-lg font-extrabold text-[#191a1f]">
          ${tool.price}
        </span>

        <span className="text-[10px] text-gray-400">
          /{tool.period}
        </span>
      </div>

      {/* Features */}
      <ul className="mt-3 flex-1 space-y-2">
        <li className="flex items-center gap-2 text-xs text-gray-600">
          <span className="text-emerald-500">✓</span>
          {tool.features?.[0]}
        </li>

        <li className="flex items-center gap-2 text-xs text-gray-600">
          <span className="text-emerald-500">✓</span>
          {tool.features?.[1]}
        </li>

        <li className="flex items-center gap-2 text-xs text-gray-600">
          <span className="text-emerald-500">✓</span>
          {tool.features?.[2]}
        </li>
      </ul>

      {/* Buy Button */}
      <button
        onClick={() => {
          setCarts([...carts, tool])
          setIsDisabled(true)
          setTotal(total+tool.price)
        }}
        disabled={isDisabled}
        type="button"
        className={`mt-4 flex h-10 w-full items-center justify-center rounded-full ${isDisabled ? 'opacity-50' : 'hover:opacity-90 hover:shadow-md hover:shadow-violet-500/20'} bg-linear-to-r from-[#5633c7] to-[#a000f5] text-xs font-bold text-white transition-all duration-200`}
      >
        Buy Now
      </button>

    </div>
  )
}

export default ToolsCard
