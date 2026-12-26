import { use, useState } from "react";
import ToolsCard from "./ToolsCard";
import CartItem from "./CartItem";

function Tools({ toolsPromise, carts, setCarts }) {
  const [isActiveTab, setIsActiveTab] = useState('products');
  const [total, setTotal] = useState(0);


  const tools = use(toolsPromise);

  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto w-[90%] max-w-7xl">

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191a1f] sm:text-3xl">
            Premium Digital Tools
          </h2>

          <p className="mx-auto mt-3 max-w-md text-xs leading-5 text-gray-500 sm:text-sm">
            Choose from our curated collection of premium digital products
            designed to boost your productivity and creativity.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex items-center justify-center">
          <button
            onClick={() => setIsActiveTab('products')}
            type="button"
            className={`rounded-full ${isActiveTab === 'products' ? 'bg-linear-to-r from-[#5633c7] to-[#a000f5] text-white shadow-md shadow-violet-500/20' : 'bg-gray-100 text-[#191a1f] transition-colors hover:text-[#5633c7]'} px-5 py-2 text-xs font-semibold `}
          >
            Products
          </button>

          <button
            onClick={() => setIsActiveTab('carts')}
            type="button"
            className={`rounded-full ${isActiveTab === 'carts' ? 'bg-linear-to-r from-[#5633c7] to-[#a000f5] text-white shadow-md shadow-violet-500/20' : 'bg-gray-100 text-[#191a1f] transition-colors hover:text-[#5633c7]'}  px-5 py-2 text-xs font-semibold `}
          >
            Cart ({carts.length})
          </button>
        </div>

      </div>

      {
        isActiveTab === 'products' ?
          <div className="mx-auto mt-8 grid md:w-[70%] max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {
              tools.map(tool => <ToolsCard key={tool.id} tool={tool} carts={carts} setCarts={setCarts} total={total} setTotal={setTotal} />)
            }
          </div> :
          <>
            {carts.length === 0 ?
              <div className="flex justify-center items-center p-20 bg-slate-100 mt-6 mx-20 rounded-3xl">
                <h2 className="text-center text-xs">No Cart Added!!</h2>
              </div> :
              <div className="mx-auto mt-8 md:w-[80%] p-12 border border-slate-200 rounded-3xl">
                <h2 className="mb-2 font-bold">Your Cart</h2>
                <div className="space-y-3">
                  {carts.map(cart => <CartItem key={cart.id} tool={cart} carts={carts} setCarts={setCarts} total={total} setTotal={setTotal} ></CartItem>)}
                </div>
                <div className="flex justify-between mt-2 text-xs">
                  <h3>Total</h3>
                  <h3 className="text-lg font-extrabold">${total}</h3>
                </div>
                <button onClick={() => setCarts([])} className="bg-indigo-600 text-white text-sm w-full py-2 rounded-3xl mt-4">Proceed to Checkout</button>
              </div>}
          </>
      }
    </section>
  )
}

export default Tools
