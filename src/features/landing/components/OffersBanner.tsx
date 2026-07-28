import React, { useState } from 'react';
import { Tag, Copy, Check, Percent, CreditCard } from 'lucide-react';
import { Offer } from '../types/landing.types';

interface OffersBannerProps {
  offers: Offer[];
}

export const OffersBanner: React.FC<OffersBannerProps> = ({ offers }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const safeOffers = Array.isArray(offers) ? offers : [];

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section className="py-8 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-black text-white">Exclusive Payment Offers & Discounts</h2>
          </div>
          <span className="text-xs text-zinc-400">Save up to 50% with credit cards & wallets</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {safeOffers.map((offer) => (
            <div
              key={offer.id}
              className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">{offer.title}</h3>
                  <p className="text-[11px] text-zinc-400 line-clamp-1">{offer.description}</p>
                  <span className="text-[10px] text-zinc-500">{offer.validity}</span>
                </div>
              </div>

              <button
                onClick={() => handleCopy(offer.code)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-amber-400 transition shrink-0"
              >
                {copiedCode === offer.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{offer.code}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
