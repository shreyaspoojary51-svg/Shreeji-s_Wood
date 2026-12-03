import React, { useState } from 'react';
import { ArrowRight, Check, MapPin, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_FACTS,
  IMAGES,
  LOCALITY_PROFILES,
  PageRoute,
  SIGNATURE_PIECES,
} from '../data/catalog';
import { EstimatorCategoryId } from '../utils/estimator';
import { ResilientImage } from './ResilientImage';
import { CraftNarrativeScroll } from './CraftNarrativeScroll';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onStartEstimate: (category?: EstimatorCategoryId) => void;
  onOpenBooking: (context?: string) => void;
}

export function HomePage({
  onNavigate,
  onStartEstimate,
  onOpenBooking,
}: HomePageProps) {
  // Track active wood-finish swatch per signature card
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>(() =>
    Object.fromEntries(SIGNATURE_PIECES.map((p) => [p.id, 0]))
  );

  return (
    <div className="bg-[#FAF8F3] dark:bg-[#161411]">
      {/* 1. FULL-BLEED ARCHITECTURAL HERO */}
      <section className="relative min-h-[86svh] flex flex-col justify-between overflow-hidden bg-[#181512] pt-20 sm:pt-28">
        <div className="absolute inset-0">
          <img
            src={IMAGES.heroLiving}
            alt="Handcrafted solid Burma teak sofa and center table in a sunlit Indian living room"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#161411]/92 via-[#161411]/45 to-[#161411]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#161411]/80 via-[#161411]/40 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-10 sm:py-16">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-[#E8B178] mb-4">
              Kasheli &amp; Dargah Rd, Bhiwandi · Solid Timber Craftsmanship Since 2000
            </p>

            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-semibold text-[#FAF8F3] leading-[1.06] tracking-tight mb-5">
              Honest solid-wood furniture, crafted to your room.
            </h1>

            <p className="text-base sm:text-lg text-[#EAE4DA]/90 leading-relaxed max-w-2xl mb-8">
              Factory-direct seasoned Sheesham and Burma Teak furniture—with exact timber
              disclosed in writing, transparent budget ranges, and a 5-year structural warranty
              across Bhiwandi, Thane, Kalyan, and Mumbai.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => onStartEstimate('sofa')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#C8792A] hover:bg-[#A9621F] text-white text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Estimate Your Cost in 60s</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 py-3 text-sm sm:text-[15px] font-medium text-[#FAF8F3] hover:text-[#E8B178] border-b border-white/40 hover:border-[#E8B178] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Real Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Proof Strip (Verified Public Facts Only) */}
        <div className="relative z-10 border-t border-white/15 bg-[#161411]/82 backdrop-blur-md">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-[#FAF8F3]">
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums">
                Est. {BUSINESS_FACTS.justdialEstYear}
              </p>
              <p className="text-xs text-[#D1C9BC] mt-0.5">
                Justdial record · 10+ yrs IndiaMART
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums">
                {BUSINESS_FACTS.justdialRating}★ · ~{BUSINESS_FACTS.justdialReviewsCount}
              </p>
              <p className="text-xs text-[#D1C9BC] mt-0.5">
                Public Justdial customer reviews
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums">
                {BUSINESS_FACTS.justdialPhotoCount}+ Photos
              </p>
              <p className="text-xs text-[#D1C9BC] mt-0.5">
                Real workshop &amp; home installations
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums">
                5 Years
              </p>
              <p className="text-xs text-[#D1C9BC] mt-0.5">
                Written frame warranty &amp; wood disclosure
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE COLLECTION WITH INTERACTIVE WOOD-FINISH SWAPPER */}
      <section
        aria-labelledby="signature-collection-heading"
        className="py-20 sm:py-28 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9A5616] dark:text-[#E29A52] mb-3">
              Signature Builds · Interactive Timber &amp; Polish Preview
            </p>
            <h2
              id="signature-collection-heading"
              className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1C18] dark:text-[#F0ECE4] leading-[1.1]"
            >
              Tap a wood finish to compare grain, lead time, and honest pricing.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1F1C18] dark:text-[#F0ECE4] hover:text-[#9A5616] dark:hover:text-[#E29A52] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Browse all 8 documented builds</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SIGNATURE_PIECES.map((piece) => {
            const swatchIdx = selectedSwatches[piece.id] ?? 0;
            const activeSwatch = piece.swatches[swatchIdx];

            return (
              <article
                key={piece.id}
                className="flex flex-col bg-white dark:bg-[#201D19] border border-[#E5DDD0] dark:border-[#2E2A24] rounded-md overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE7DE] dark:bg-[#26221C]">
                  <ResilientImage
                    src={piece.image}
                    alt={`${piece.alt} shown in ${activeSwatch.label}`}
                    className="w-full h-full"
                    style={{ filter: activeSwatch.filterCss }}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#6B6257] dark:text-[#ABA396] mb-2">
                    <span>{piece.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{piece.dimensions}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#1F1C18] dark:text-[#F0ECE4] leading-snug mb-2">
                    {piece.title}
                  </h3>

                  <p className="text-sm text-[#5A534A] dark:text-[#BDB5A8] leading-relaxed mb-5">
                    {piece.materialNote}
                  </p>

                  {/* Interactive Wood-Finish Swatches */}
                  <div className="pt-4 mt-auto border-t border-[#ECE4D8] dark:border-[#2E2A24] space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2.5">
                        <span className="font-medium text-[#1F1C18] dark:text-[#F0ECE4]">
                          {activeSwatch.label}
                        </span>
                        <span className="text-[#6B6257] dark:text-[#ABA396]">
                          {activeSwatch.species}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5" role="radiogroup" aria-label={`Wood finishes for ${piece.title}`}>
                        {piece.swatches.map((swatch, idx) => {
                          const isSelected = idx === swatchIdx;
                          return (
                            <button
                              key={swatch.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              aria-label={`${swatch.label} (${swatch.species})`}
                              onClick={() =>
                                setSelectedSwatches((prev) => ({ ...prev, [piece.id]: idx }))
                              }
                              className={`relative w-9 h-9 rounded-full transition-transform cursor-pointer flex items-center justify-center ${
                                isSelected
                                  ? 'ring-2 ring-[#C8792A] ring-offset-2 ring-offset-white dark:ring-offset-[#201D19] scale-105'
                                  : 'opacity-80 hover:opacity-100'
                              }`}
                              style={{
                                background: `linear-gradient(135deg, ${swatch.hex} 0%, ${swatch.grainHex} 100%)`,
                              }}
                            >
                              {isSelected && (
                                <Check className="w-4 h-4 text-white drop-shadow" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between gap-2 pt-1">
                      <div>
                        <p className="font-mono text-base font-medium text-[#1F1C18] dark:text-[#F0ECE4] tabular-nums">
                          {activeSwatch.priceRange}
                        </p>
                        <p className="text-xs text-[#6B6257] dark:text-[#ABA396] tabular-nums">
                          Build time: {activeSwatch.leadTime}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onStartEstimate(piece.estimatorCategoryId as EstimatorCategoryId)
                        }
                        className="px-3.5 py-2 text-xs font-semibold rounded-md border border-[#D4C9B8] dark:border-[#3D372E] text-[#1F1C18] dark:text-[#F0ECE4] hover:border-[#C8792A] hover:text-[#9A5616] dark:hover:text-[#E29A52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Customize Size
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. SCROLL-DRIVEN CRAFT NARRATIVE */}
      <CraftNarrativeScroll onOpenEstimator={() => onStartEstimate('sofa')} />

      {/* 4. BEFORE & AFTER FURNITURE POLISHING & RESTORATION SHOWCASE */}
      <section
        id="restoration-showcase"
        aria-labelledby="restoration-heading"
        className="py-20 sm:py-28 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-[#9A5616] dark:text-[#E29A52]">
              Heritage Polishing &amp; Restoration · Est. 2000
            </p>
            <h2
              id="restoration-heading"
              className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1C18] dark:text-[#F0ECE4] leading-[1.1]"
            >
              Don&apos;t replace real heirloom timber—restore it.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4E4840] dark:text-[#C4BCB0]">
              Before expanding into full-room furniture manufacturing, Shreeji&apos;s Wood earned
              its reputation across Bhiwandi and Thane for specialist furniture polishing. We strip
              sun-damaged lacquer, tighten loose joints, and hand-rub 5 coats of satin oil or
              melamine in 3 to 5 days.
            </p>

            <dl className="grid grid-cols-2 gap-6 py-5 border-y border-[#E5DDD0] dark:border-[#2E2A24]">
              <div>
                <dt className="text-xs text-[#6B6257] dark:text-[#ABA396]">Typical Restoration</dt>
                <dd className="font-mono text-base font-medium text-[#1F1C18] dark:text-[#F0ECE4] tabular-nums mt-1">
                  ₹12,000 – ₹28,000
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B6257] dark:text-[#ABA396]">Turnaround Window</dt>
                <dd className="font-mono text-base font-medium text-[#1F1C18] dark:text-[#F0ECE4] tabular-nums mt-1">
                  3 – 5 Days
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onStartEstimate('polishing')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#C8792A] hover:bg-[#A9621F] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Estimate Polishing Cost</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenBooking('Heirloom Furniture Polishing Inspection')}
                className="text-sm font-medium text-[#1F1C18] dark:text-[#F0ECE4] hover:text-[#9A5616] dark:hover:text-[#E29A52] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book on-site inspection
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      {/* 5. TRUST & LOCALITY ARCHITECTURE BAND */}
      <section
        aria-labelledby="trust-band-heading"
        className="py-20 bg-[#1F1C18] text-[#FAF8F3] border-t border-[#2E2A24]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#E8B178]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Why Bhiwandi &amp; Thane Homeowners Trust Our Kasheli Workshop</span>
              </div>
              <h2
                id="trust-band-heading"
                className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]"
              >
                Every plank disclosed. Every price range published before you call.
              </h2>
              <p className="text-[15px] text-[#D4CCC0] leading-relaxed max-w-2xl">
                Stop guessing whether a showroom sofa hides particle board beneath dark polish.
                Inspect your unsanded frame in Kasheli, track every workshop milestone on your
                phone, and receive a written 5-year structural warranty at installation.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Free Doorstep Measurement Visit')}
                  className="px-6 py-3.5 rounded-md bg-[#C8792A] hover:bg-[#A9621F] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Free Measurement
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('materials')}
                  className="px-5 py-3.5 rounded-md border border-white/25 hover:border-[#E8B178] text-[#FAF8F3] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Warranty &amp; Wood Guide
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tracker')}
                  className="text-sm font-medium text-[#E8B178] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Preview Live Order Tracker →
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 border border-white/15 rounded-md p-6 sm:p-7 bg-white/[0.03]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#E8B178] mb-4">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Direct Workshop Service Areas (MMR)</span>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {LOCALITY_PROFILES.map((loc) => (
                  <button
                    key={loc.slug}
                    type="button"
                    onClick={() => onNavigate('locations')}
                    className="text-left group cursor-pointer"
                  >
                    <p className="font-serif text-xl text-[#FAF8F3] group-hover:text-[#E8B178] transition-colors">
                      {loc.name}
                    </p>
                    <p className="text-xs text-[#BDB4A7]">{loc.driveFromWorkshop}</p>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/12 flex items-center justify-between text-xs text-[#BDB4A7]">
                <span>Showroom: Dargah Rd, Bhiwandi 421302</span>
                <a
                  href={`tel:${BUSINESS_FACTS.primaryPhoneRaw}`}
                  className="font-mono text-[#FAF8F3] hover:text-[#E8B178]"
                >
                  {BUSINESS_FACTS.primaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
