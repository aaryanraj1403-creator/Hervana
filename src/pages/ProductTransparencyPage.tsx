import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft, Leaf, Recycle, ShieldCheck, PackageCheck, ShoppingBag } from 'lucide-react';
import { ILLUSTRATIVE_PRODUCTS } from '../data/products';
import { useApp } from '../context/AppContext';

export const ProductTransparencyPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useApp();
  const product = ILLUSTRATIVE_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="font-serif text-3xl font-bold text-[#24352B]">Product Not Found</h1>
        <Link to="/shop" className="text-sm font-semibold text-[#285C40] hover:underline">
          ← Back to Sustainable Store
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#285C40] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Store
      </Link>

      <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
        <strong>Demonstration Transparency Record:</strong> Batch data, material composition, and
        environmental claims shown below are illustrative prototype information.
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#285C40]">
                  {product.category}
                </span>
                <h1 className="font-serif text-3xl font-bold text-[#24352B] mt-1">
                  {product.name}
                </h1>
              </div>
              <span className="font-serif text-2xl font-bold text-[#285C40]">₹{product.price}</span>
            </div>
            <p className="mt-4 text-sm text-[#4E6356] leading-relaxed">{product.description}</p>
            <button
              onClick={() => addToCart(product, 1)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#285C40] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4731] transition"
            >
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
              <h2 className="font-serif text-lg font-semibold text-[#24352B] flex items-center gap-2">
                <Leaf className="h-5 w-5 text-[#285C40]" /> Product Composition
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#4E6356] list-disc pl-5">
                {product.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
              <h2 className="font-serif text-lg font-semibold text-[#24352B] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#285C40]" /> Usage Instructions
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#4E6356] list-disc pl-5">
                {product.usageInstructions.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
              <h2 className="font-serif text-lg font-semibold text-[#24352B] flex items-center gap-2">
                <Recycle className="h-5 w-5 text-[#285C40]" /> Safe Disposal Guidelines
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#4E6356] list-disc pl-5">
                {product.disposalInstructions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
              <h2 className="font-serif text-lg font-semibold text-[#24352B] flex items-center gap-2">
                <PackageCheck className="h-5 w-5 text-[#285C40]" /> Composting & Sustainability
              </h2>
              <p className="mt-3 text-sm text-[#4E6356] leading-relaxed">
                {product.sustainabilityInfo}
              </p>
              <p className="mt-2 text-xs text-[#285C40] bg-[#DCE8D8]/40 rounded-lg p-2.5">
                {product.compostingNote}
              </p>
            </div>
          </div>
        </div>

        {/* QR & Batch Sidebar */}
        <div className="space-y-5">
          <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#285C40]">
              Verified Demo QR
            </p>
            <div className="my-4 inline-block rounded-2xl bg-[#FAF8F2] p-4 border border-[#A8C3A0]/40">
              <QRCodeSVG
                value={`${window.location.origin}${import.meta.env.BASE_URL}#/product/${product.id}`}
                size={150}
                fgColor="#285C40"
                bgColor="#FAF8F2"
              />
            </div>
            <div className="text-left space-y-2 text-xs text-[#4E6356] border-t border-[#A8C3A0]/30 pt-4">
              <p>
                <strong>Batch No:</strong> {product.batchInfo.batchNumber}
              </p>
              <p>
                <strong>Manufactured:</strong> {product.batchInfo.manufacturedDate}
              </p>
              <p>
                <strong>Unit:</strong> {product.batchInfo.facility}
              </p>
              <p>
                <strong>QC Status:</strong> {product.batchInfo.qualityCheck}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
