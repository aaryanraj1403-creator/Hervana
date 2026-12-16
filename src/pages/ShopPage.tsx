import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Search, QrCode, ShoppingBag, Plus, Minus, X } from 'lucide-react';
import { ILLUSTRATIVE_PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types';
import { useApp } from '../context/AppContext';
import { ProductMockup } from '../components/ProductMockup';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Menstrual Care',
  'Reusable Care',
  'Hygiene Kits',
  'Postpartum Care',
];

export const ShopPage: React.FC = () => {
  const { addToCart } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [qrProduct, setQrProduct] = useState<Product | null>(null);

  const filtered = ILLUSTRATIVE_PRODUCTS.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const getQty = (id: string) => quantities[id] || 1;
  const setQty = (id: string, val: number) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, Math.min(10, val)) }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
            Illustrative Sustainable Store
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B] mt-2">
            Eco-Conscious Care Products
          </h1>
          <p className="text-sm text-[#4E6356] mt-1">
            Sample products and prices are illustrative for prototype demonstration. Scan any QR
            code for full material & disposal transparency.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4E6356]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pads, cups, kits..."
            className="w-full rounded-full border border-[#A8C3A0]/60 bg-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#285C40]"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'bg-[#285C40] text-white'
                : 'bg-white border border-[#A8C3A0]/50 text-[#24352B] hover:bg-[#DCE8D8]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#A8C3A0] bg-white p-12 text-center">
          <p className="font-serif text-lg text-[#24352B]">No products match your search.</p>
          <button
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
            className="mt-3 text-sm font-semibold text-[#285C40] hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-[#A8C3A0]/40 bg-white p-5 shadow-sm"
            >
              <div>
                <div
                  className={`h-44 rounded-xl bg-gradient-to-br ${product.imageBg} flex items-center justify-center relative mb-4 p-3`}
                >
                  <ProductMockup productId={product.id} name={product.name} />
                  {product.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#285C40]">
                      {product.badge}
                    </span>
                  )}
                  <button
                    onClick={() => setQrProduct(product)}
                    title="Show Product QR Code"
                    className="absolute top-3 right-3 rounded-full bg-white/95 p-2 text-[#285C40] shadow-sm hover:scale-105 transition"
                  >
                    <QrCode className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-serif text-xl font-semibold text-[#24352B]">
                    {product.name}
                  </h2>
                  <span className="text-lg font-bold text-[#285C40]">₹{product.price}</span>
                </div>
                <p className="mt-1.5 text-sm text-[#4E6356]">{product.shortDescription}</p>
                <p className="mt-2 text-xs text-[#285C40] font-medium">
                  Materials: {product.materials[0]}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#4E6356]">Quantity</span>
                  <div className="inline-flex items-center rounded-full border border-[#A8C3A0]/60 bg-[#FAF8F2]">
                    <button
                      onClick={() => setQty(product.id, getQty(product.id) - 1)}
                      aria-label="Decrease quantity"
                      className="p-1.5 text-[#24352B] hover:text-[#285C40]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 text-xs font-semibold">{getQty(product.id)}</span>
                    <button
                      onClick={() => setQty(product.id, getQty(product.id) + 1)}
                      aria-label="Increase quantity"
                      className="p-1.5 text-[#24352B] hover:text-[#285C40]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(product, getQty(product.id))}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#285C40] py-2.5 text-xs font-semibold text-white hover:bg-[#1E4731] transition"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Cart
                  </button>
                  <Link
                    to={`/product/${product.id}`}
                    className="inline-flex items-center justify-center rounded-full border border-[#285C40]/30 px-4 py-2.5 text-xs font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40 transition"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QR Modal */}
      {qrProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <button
              onClick={() => setQrProduct(null)}
              aria-label="Close QR Modal"
              className="absolute top-4 right-4 text-[#4E6356] hover:text-[#24352B]"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-serif text-xl font-bold text-[#24352B]">{qrProduct.name}</h3>
            <p className="text-xs text-[#4E6356] mt-1">
              Scan to open Smart Product Transparency Page (Demo)
            </p>
            <div className="my-5 inline-block rounded-2xl border border-[#A8C3A0]/50 bg-[#FAF8F2] p-4">
              <QRCodeSVG
                value={`${window.location.origin}${import.meta.env.BASE_URL}#/product/${qrProduct.id}`}
                size={168}
                fgColor="#285C40"
                bgColor="#FAF8F2"
              />
            </div>
            <p className="text-[11px] text-[#4E6356] mb-2">
              Batch: {qrProduct.batchInfo.batchNumber}
            </p>
            <p className="text-[10px] text-amber-800 bg-amber-50 rounded-lg p-2 mb-4 break-all">
              QR opens: {`${window.location.origin}${import.meta.env.BASE_URL}#/product/${qrProduct.id}`}
            </p>
            <Link
              to={`/product/${qrProduct.id}`}
              onClick={() => setQrProduct(null)}
              className="block w-full rounded-full bg-[#285C40] py-2.5 text-xs font-semibold text-white hover:bg-[#1E4731]"
            >
              Open Transparency Page
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
