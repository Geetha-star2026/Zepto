import { Search, ShoppingCart, MapPin } from "lucide-react";

export function MockHomeFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zepto-bg pb-24">
      <header className="sticky top-0 z-10 bg-white border-b border-zepto-border">
        <div className="mx-auto max-w-md px-4 py-3 flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1 text-xs text-zepto-text-sec"
            aria-label="Delivery location"
          >
            <MapPin size={14} className="text-zepto-accent" />
            <span className="font-medium text-zepto-text">Home</span>
            <span className="text-zepto-text-mute">· 9 min</span>
          </button>
          <button
            type="button"
            className="ml-auto p-2 -mr-2 text-zepto-text-sec relative"
            aria-label="Cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
        <div className="mx-auto max-w-md px-4 pb-3">
          <div className="flex items-center gap-2 rounded-card bg-zepto-surface px-3 py-2 border border-zepto-border">
            <Search size={16} className="text-zepto-text-mute" />
            <span className="text-sm text-zepto-text-mute">
              Search &quot;kurkure&quot;
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md px-4 py-4 space-y-4">{children}</main>

      <footer className="fixed bottom-0 inset-x-0 bg-white border-t border-zepto-border">
        <div className="mx-auto max-w-md px-4 py-3 text-xs text-zepto-text-mute text-center">
          A buildathon prototype · Mock chrome · Not affiliated
        </div>
      </footer>
    </div>
  );
}
