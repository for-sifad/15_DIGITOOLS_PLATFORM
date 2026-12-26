
function CartItem({ tool, carts, setCarts, total, setTotal }) {
    const setFilterCarts = (tool) => {
        const filterdCarts = carts.filter(cart => cart.name !== tool.name);
        setCarts(filterdCarts)
    }

    return (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 bg-white px-4 py-4 shadow-sm transition-shadow hover:shadow-md">

            {/* Tool Information */}
            <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                    <img src={tool.icon} alt={tool.name} className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#191a1f]">
                        {tool.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                        ${tool.price}
                    </p>
                </div>

            </div>

            {/* Remove Button */}
            <button
                onClick={() => {
                    setTotal(total - tool.price)
                    setFilterCarts(tool)
                }}
                type="button"
                className="shrink-0 border-0 bg-transparent text-xs font-semibold text-pink-600 transition-colors hover:text-red-700 cursor-pointer"
            >
                Remove
            </button>

        </div>
    )
}

export default CartItem
