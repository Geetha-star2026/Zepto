export function PromoBanner() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {/* Banner 1 — Zero fees */}
      <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-zepto-purple to-zepto-purple-mid p-5 text-white">
        <p className="text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">
          All New Zepto Experience
        </p>
        <p className="text-xl font-extrabold mb-3">
          <span className="text-yellow-300">₹0</span> Fees
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-purple-100">
          <span className="flex items-center gap-1">
            <span className="text-green-400">✓</span> ₹0 Handling Fee
          </span>
          <span className="flex items-center gap-1">
            <span className="text-green-400">✓</span> ₹0 Delivery Fee*
          </span>
          <span className="flex items-center gap-1">
            <span className="text-green-400">✓</span> ₹0 Surge Fee
          </span>
        </div>
        <p className="text-[9px] text-purple-300 mt-2">
          *T&C Apply. Above specific minimum order value
        </p>
      </div>

      {/* Banner 2 — Summer cravings */}
      <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-amber-50 to-orange-100 border border-amber-200/60 p-5">
        <p className="text-xs font-medium text-amber-600 uppercase tracking-wider mb-1">
          Summer Specials
        </p>
        <p className="text-xl font-extrabold text-amber-900 mb-1">
          Beat the Heat 🍦
        </p>
        <p className="text-xs text-amber-700">
          Ice creams, kulfi & frozen treats — delivered in minutes
        </p>
        <button
          type="button"
          className="mt-3 px-4 py-2 bg-white text-sm font-semibold text-amber-900 rounded-xl border border-amber-200 hover:bg-amber-50 transition"
        >
          Order now
        </button>
      </div>
    </div>
  );
}
