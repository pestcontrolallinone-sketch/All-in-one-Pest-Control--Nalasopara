import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, SlidersHorizontal } from 'lucide-react';
import { getResponsiveImageMeta, makeImageSpec } from '../data/business';
import { ImageSeoSpec } from '../types/seo';
import ResilientImage from './ResilientImage';

export type BeforeAfterServiceId =
  | 'cockroach'
  | 'bedbug'
  | 'termite'
  | 'mosquito'
  | 'rats'
  | 'ants'
  | 'lizard'
  | 'allservices';

interface BeforeAfterCase {
  id: BeforeAfterServiceId;
  tabLabel: string;
  serviceTitle: string;
  serviceUrl: string;
  prepSummary: string;
  timelineSummary: string;
  beforeImage: ImageSeoSpec;
  afterImage: ImageSeoSpec;
  beforeCaption: string;
  afterCaption: string;
  beforePoints: string[];
  afterPoints: string[];
  supportsSlider: boolean;
}

const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'cockroach',
    tabLabel: 'Cockroach',
    serviceTitle: 'Kitchen Cockroach Control (Low-Odor Gel)',
    serviceUrl: '/cockroach-pest-control/',
    prepSummary: 'Keep utensils & food covered · Family stays inside home',
    timelineSummary: 'Colony decline across 7–14 days · No harsh spray smell',
    supportsSlider: true,
    beforeImage: makeImageSpec(
      'baCockroachBefore',
      'cockroach-infestation-before-kitchen-cabinet-hinge.jpg',
      'German cockroaches hiding along damp wooden kitchen cabinet hinge before gel treatment',
      'Before: German cockroaches hiding inside warm cabinet hinges and sink moisture.'
    ),
    afterImage: makeImageSpec(
      'baCockroachAfter',
      'cockroach-control-after-clean-kitchen-cabinet-hinge.jpg',
      'Spotless dry kitchen cabinet hinge with discreet precision cockroach gel dots after service',
      'After: Clean dry hinge line protected with invisible micro-dot gel bait.'
    ),
    beforeCaption: 'Warm cabinet hinges & under-sink gaps before gel placement',
    afterCaption: 'Spotless sanitized cabinet corner with hidden gel bait dots',
    beforePoints: [
      'Small brown German cockroaches breeding inside damp modular hinges and sink corners.',
      'Over-the-counter aerosol sprays only scatter adults deeper behind fridge compressors.',
      'Grease trails and egg capsules returning around spice racks every few nights.',
    ],
    afterPoints: [
      'Discreet micro-dot gel bait placed inside hinge corners where insects actually nest.',
      'Zero strong chemical odor—kitchen stays usable with normal food containers closed.',
      'Transfer effect clears hidden nymphs over 7–14 days alongside sink-drip tips.',
    ],
  },
  {
    id: 'bedbug',
    tabLabel: 'Bed Bug',
    serviceTitle: 'Bedroom Bed Bug Clearance (Two-Stage)',
    serviceUrl: '/bed-bug-pest-control/',
    prepSummary: 'Hot-wash bedsheets · Keep bedrooms open to air for 3–4 hours',
    timelineSummary: 'Follow-up inspection in 14–21 days for late-hatching eggs',
    supportsSlider: true,
    beforeImage: makeImageSpec(
      'baBedbugBefore',
      'bed-bug-mattress-seam-before-treatment.jpg',
      'Bed bugs and dark fecal spotting visible inside mattress piping seam before inspection',
      'Before: Bed bugs & dark spotting along stitched mattress piping and bed joints.'
    ),
    afterImage: makeImageSpec(
      'baBedbugAfter',
      'bed-bug-clean-bedroom-after-treatment.jpg',
      'Fresh spotless sunlit wooden bed frame and crisp cotton sheet after bed bug treatment',
      'After: Treated bed frame joints, aired mattress & fresh laundered bedding.'
    ),
    beforeCaption: 'Mattress stitching & bed-box crevices showing active harbourage',
    afterCaption: 'Cleared, aired wooden bed frame & fresh crisp bedroom after service',
    beforePoints: [
      'Pinpoint dark spotting and flat reddish bed bugs tucked inside mattress piping and headboards.',
      'Bugs hiding behind switchboards and curtain pleats within arm’s reach of sleeping areas.',
      'Bites waking family members up at night despite changing ordinary bedsheets.',
    ],
    afterPoints: [
      'Thorough seam-by-seam inspection and targeted crack treatment across wooden bed joints.',
      'Simple heat-wash linen steps and clear 3–4 hour drying guidance before bedtime.',
      'Planned 14–21 day follow-up check stops newly hatched nymphs from restarting cycles.',
    ],
  },
  {
    id: 'termite',
    tabLabel: 'Termite',
    serviceTitle: 'Anti-Termite Drilling & Wood Protection',
    serviceUrl: '/termite-control/',
    prepSummary: 'Keep bottom cupboards cleared · Clean same-day surface wiping',
    timelineSummary: 'Sealed perimeter barrier protects door frames & wardrobes',
    supportsSlider: true,
    beforeImage: makeImageSpec(
      'baTermiteBefore',
      'termite-mud-tubes-bathroom-doorframe-before.jpg',
      'Subterranean termite mud tubes and peeling paint on wooden bathroom door frame before treatment',
      'Before: Active termite mud trails climbing damp wooden door skirting.'
    ),
    afterImage: makeImageSpec(
      'baTermiteAfter',
      'termite-sealed-doorframe-barrier-after.jpg',
      'Clean repaired wooden door frame bottom with neatly color-matched anti-termite plugs after treatment',
      'After: Dry door frame edge with concealed floor-junction barrier seals.'
    ),
    beforeCaption: 'Mud shelter tubes rising from damp floor tile joints into wood',
    afterCaption: 'Neatly sealed perimeter drill points matching clean wooden frame',
    beforePoints: [
      'Earthy mud tubes emerging behind bathroom tiles and soaking wooden door frame bottoms.',
      'Blistering paint and hollow knocking sounds spreading silently up wardrobe backs.',
      'Surface wiping never reaches underground colonies feeding beneath tiled slabs.',
    ],
    afterPoints: [
      'Targeted perimeter drilling along floor-wall joints injects a continuous soil-line barrier.',
      'Wood framing and back panels protected cleanly with discreet color-matched hole sealing.',
      'Clear moisture-prevention guidance around bathroom thresholds to guard woodwork long-term.',
    ],
  },
  {
    id: 'mosquito',
    tabLabel: 'Mosquito',
    serviceTitle: 'Mosquito Larvicide & Compound Perimeter Spray',
    serviceUrl: '/mosquito-control/',
    prepSummary: 'Empty flowerpot trays · Close balcony sliding doors during fogging',
    timelineSummary: 'Evening bite relief across societies, gardens & stairwells',
    supportsSlider: false,
    beforeImage: makeImageSpec(
      'mosquitoGarden',
      'mosquito-breeding-garden-drain-before.jpg',
      'Shaded garden planters and damp courtyard boundary before mosquito control inspection',
      'Before: Shaded plant foliage and stagnant drain pockets harbouring evening mosquitoes.'
    ),
    afterImage: makeImageSpec(
      'workMosquitoSprayer',
      'mosquito-cold-fogging-society-compound-after.jpg',
      'All In One Pest Control technician misting residential housing compound foliage and drains',
      'After: Targeted perimeter misting & drain larvicide application across compound.'
    ),
    beforeCaption: 'Damp plant corners & stagnant drain traps breeding mosquitoes',
    afterCaption: 'Scheduled society perimeter misting & breeding-spot larvicide care',
    beforePoints: [
      'Heavy evening mosquito bites in ground-floor flats, society gardens, and parking stilts.',
      'Hidden breeding inside potted plant saucers, terrace water drums, and blocked rain gutters.',
    ],
    afterPoints: [
      'Larvicide placement in stagnant compound drains paired with targeted perimeter spraying.',
      'Practical breeding-source checklist shared with building watchmen and residents.',
    ],
  },
  {
    id: 'rats',
    tabLabel: 'Rats & Rodent',
    serviceTitle: 'Rat & Rodent Proofing + Tamper-Resistant Stations',
    serviceUrl: '/rat-rodent-control/',
    prepSummary: 'Keep back-room & sink pipe aisles clear · Seal pet food & grain sacks',
    timelineSummary: 'Steel-mesh pipe proofing + locked bait station monitoring',
    supportsSlider: true,
    beforeImage: makeImageSpec(
      'baRatBefore',
      'rat-droppings-pipe-gap-before-proofing.jpg',
      'Rat droppings and gnawed cardboard grocery box near open PVC utility drain pipe before proofing',
      'Before: Rat droppings and gnawed cartons near unsealed utility drain pipe openings.'
    ),
    afterImage: makeImageSpec(
      'baRatAfter',
      'rodent-sealed-pipe-collar-bait-station-after.jpg',
      'Stainless wire mesh collar sealing pipe wall gap with locked black rodent bait station after service',
      'After: Steel wire-mesh pipe collar, swept floor & locked tamper-resistant bait box.'
    ),
    beforeCaption: 'Unsealed utility pipe wall gap, droppings & chewed cartons',
    afterCaption: 'Mesh-sealed pipe collar with locked bait station flush to skirting',
    beforePoints: [
      'Droppings behind washing machines, utility drains, and dry grocery boxes inside storage corners.',
      'Gnawed cardboard cartons, loose AC sleeves, and electrical wires along skirting trails.',
    ],
    afterPoints: [
      'Entry sleeves mapped and sealed cleanly with sturdy stainless-steel wire mesh collars.',
      'Locked tamper-resistant stations placed securely away from children and domestic pets.',
    ],
  },
  {
    id: 'ants',
    tabLabel: 'Ants',
    serviceTitle: 'Sweet & Red Ant Trail Baiting (Kitchen & Sill)',
    serviceUrl: '/ant-control/',
    prepSummary: 'Clear spice jars off sill temporarily · Avoid wiping trail with bleach beforehand',
    timelineSummary: 'Foraging workers carry non-repellent bait straight back to nests',
    supportsSlider: true,
    beforeImage: makeImageSpec(
      'baAntsBefore',
      'ant-trails-kitchen-granite-window-before.jpg',
      'Red and black household ants trailing along black granite kitchen counter edge and sugar spills before gel baiting',
      'Before: Continuous ant trail climbing tile grout and window sill toward pantry containers.'
    ),
    afterImage: makeImageSpec(
      'baAntsAfter',
      'ant-free-clean-kitchen-counter-after.jpg',
      'Spotless dry kitchen granite counter and window sill free of ants after gel bait treatment',
      'After: Clear granite ledge & sealed tile edge after colony-transfer baiting.'
    ),
    beforeCaption: 'Trailing red/black ants along window sill grout & steel containers',
    afterCaption: 'Spotless, ant-free countertop & sealed spice corner after treatment',
    beforePoints: [
      'Tiny sweet ants and biting red ants marching out of granite grout gaps and sliding tracks.',
      'Mopping with surface cleaner only breaks scent trails temporarily for a few hours.',
    ],
    afterPoints: [
      'Slow-acting non-repellent ant gel placed cleanly along hidden window hinges and tile cracks.',
      'Worker ants share the bait deeper into wall colonies so activity settles within days.',
    ],
  },
  {
    id: 'lizard',
    tabLabel: 'Lizard',
    serviceTitle: 'Wall Lizard Repellent & Lighting-Zone Barrier',
    serviceUrl: '/lizard-control/',
    prepSummary: 'Dust balcony cobwebs · Close balcony light for 1 hour after application',
    timelineSummary: 'Reduces feeder moths & applies clear corner barrier along frames',
    supportsSlider: true,
    beforeImage: makeImageSpec(
      'baLizardBefore',
      'wall-lizards-balcony-tubelight-before.jpg',
      'Wall lizards perched near balcony tube light fixture and open ventilator grille before perimeter treatment',
      'Before: House wall lizards gathering around tube lights, feeder moths & ceiling corners.'
    ),
    afterImage: makeImageSpec(
      'baLizardAfter',
      'clean-balcony-mesh-corner-after-lizard-care.jpg',
      'Spotless clean balcony ceiling corner, fitted window mesh and clean wall tube light after treatment',
      'After: Clean painted ceiling edge & screened balcony perimeter free of lizards.'
    ),
    beforeCaption: 'Lizards and light-attracted moths around balcony cornice & ventilator',
    afterCaption: 'Clean light-zone perimeter & screened window frame after barrier spray',
    beforePoints: [
      'Wall geckos resting behind tube lights, AC indoor units, curtain rods, and open balcony gaps.',
      'Night-time insects around bright LED bulbs repeatedly attracting new lizards indoors.',
    ],
    afterPoints: [
      'Non-staining perimeter repellent applied neatly along ceiling cornices, ventilators, and light bars.',
      'Practical tips on evening mesh closure and insect-load reduction keep walls calm.',
    ],
  },
  {
    id: 'allservices',
    tabLabel: 'All Services & AMC',
    serviceTitle: 'Commercial IPM, Spiders, Flies & Full Home Plans',
    serviceUrl: '/pest-control-services/',
    prepSummary: 'Pre-visit audit of sink floor drains, false ceilings & entry seals',
    timelineSummary: 'Single home visits & FSSAI-ready commercial audit logs available',
    supportsSlider: false,
    beforeImage: makeImageSpec(
      'antFlyWindow',
      'sink-drain-fly-window-track-before-inspection.jpg',
      'Stainless floor drain grating and bathroom window track checked for drain flies and ants before treatment',
      'Before: Floor traps, sink overflows & sliding window rails needing preventive care.'
    ),
    afterImage: makeImageSpec(
      'brandCommercialOfficeSpraying',
      'all-in-one-commercial-office-all-services-after.jpg',
      'All In One Pest Control technician treating corporate office pantry skirting cleanly',
      'After: Complete general & commercial IPM covering flies, spiders, rodents & AMC.'
    ),
    beforeCaption: 'Drain traps, pantry hinges & window tracks checked before plan setup',
    afterCaption: 'Clean workspace & residential surfaces maintained under scheduled IPM',
    beforePoints: [
      'Mixed seasonal pests—drain flies near wet traps, spiders in rafters, and office pantry pests.',
      'Offices, clinics, and eateries needing consistent hygiene logs across all pest groups.',
    ],
    afterPoints: [
      'Unified coverage combining gel baits, drain hygiene, exclusion checks, and written records.',
      'Flexible single visits for flats or quarterly/monthly AMC for societies and commercial spaces.',
    ],
  },
];

interface BeforeAfterShowcaseProps {
  defaultTab?: BeforeAfterServiceId;
  areaLabel?: string;
  onNavigate: (url: string) => void;
}

export default function BeforeAfterShowcase({
  defaultTab = 'cockroach',
  areaLabel,
  onNavigate,
}: BeforeAfterShowcaseProps) {
  const [activeTab, setActiveTab] = useState<BeforeAfterServiceId>(defaultTab);
  const [viewMode, setViewMode] = useState<'side-by-side' | 'slider'>('side-by-side');
  const [sliderPos, setSliderPos] = useState<number>(50);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (clipRef.current) {
      clipRef.current.style.clipPath = `inset(0 ${100 - sliderPos}% 0 0)`;
    }
    if (handleRef.current) {
      handleRef.current.style.left = `${sliderPos}%`;
    }
  }, [sliderPos, viewMode]);

  const activeCase =
    BEFORE_AFTER_CASES.find((c) => c.id === activeTab) || BEFORE_AFTER_CASES[0];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  return (
    <section
      aria-label="Before and After Pest Control Results"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-800">
            Real Field Comparison · Verified Inspection Photos
            {areaLabel ? ` · Available in ${areaLabel}` : ''}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Before &amp; After Treatment Results Across All Services
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
            See what we actually inspect before starting work and how homes, kitchens, bedrooms, woodwork, and commercial spaces look after proper targeted treatment.
          </p>
        </div>

        <a
          href="/pest-control-services/"
          onClick={(e) => handleNav(e, '/pest-control-services/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
        >
          <span>View All 36 Services</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Service Selection Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Select pest service for before and after comparison"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {BEFORE_AFTER_CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeTab === item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (!item.supportsSlider && viewMode === 'slider') {
                  setViewMode('side-by-side');
                }
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>

        {activeCase.supportsSlider && (
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'side-by-side'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Side by Side
            </button>
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'slider'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Drag Compare
            </button>
          </div>
        )}
      </div>

      {/* Selected Case Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-100 pt-4">
        <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
          {activeCase.serviceTitle}
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{activeCase.prepSummary}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-teal-800">{activeCase.timelineSummary}</span>
        </div>
      </div>

      {/* Visual Comparison Area */}
      {viewMode === 'slider' && activeCase.supportsSlider ? (
        <div className="space-y-3">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[680px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 select-none">
            {(() => {
              const afterMeta = getResponsiveImageMeta(activeCase.afterImage.src);
              const beforeMeta = getResponsiveImageMeta(activeCase.beforeImage.src);
              return (
                <>
                  <img
                    src={activeCase.afterImage.src}
                    srcSet={afterMeta.srcSet}
                    sizes="(max-width: 768px) 92vw, 760px"
                    alt={activeCase.afterImage.alt}
                    title={activeCase.afterImage.caption}
                    width={afterMeta.width}
                    height={afterMeta.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    ref={clipRef}
                    className="before-after-clip-default absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={activeCase.beforeImage.src}
                      srcSet={beforeMeta.srcSet}
                      sizes="(max-width: 768px) 92vw, 760px"
                      alt={activeCase.beforeImage.alt}
                      title={activeCase.beforeImage.caption}
                      width={beforeMeta.width}
                      height={beforeMeta.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </>
              );
            })()}

            <div
              ref={handleRef}
              className="before-after-handle-default pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-md"
            >
              <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-md">
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </div>
            </div>

            <span className="pointer-events-none absolute top-3 left-3 rounded bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white">
              Before Inspection
            </span>
            <span className="pointer-events-none absolute top-3 right-3 rounded bg-teal-800/90 px-2.5 py-1 text-xs font-semibold text-white">
              After Treatment
            </span>
          </div>

          <div className="flex items-center gap-3 px-1">
            <span className="text-xs font-medium text-slate-600 whitespace-nowrap">Before</span>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Slide to compare before and after treatment image"
              className="h-2 w-full cursor-pointer accent-teal-700"
            />
            <span className="text-xs font-medium text-teal-800 whitespace-nowrap">After</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* BEFORE CARD */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70">
            <div className="relative aspect-[4/3] border-b border-slate-200 bg-slate-100">
              <ResilientImage
                image={activeCase.beforeImage}
                borderless={true}
                showCaption={false}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded bg-slate-900/85 px-2.5 py-1 text-xs font-semibold text-white">
                Before Inspection
              </span>
            </div>
            <div className="space-y-3 p-5">
              <p className="text-sm font-semibold text-slate-900">{activeCase.beforeCaption}</p>
              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600">
                {activeCase.beforePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* AFTER CARD */}
          <div className="overflow-hidden rounded-xl border border-teal-200 bg-teal-50/30">
            <div className="relative aspect-[4/3] border-b border-teal-200 bg-slate-100">
              <ResilientImage
                image={activeCase.afterImage}
                borderless={true}
                showCaption={false}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded bg-teal-800/90 px-2.5 py-1 text-xs font-semibold text-white">
                After Treatment
              </span>
            </div>
            <div className="space-y-3 p-5">
              <p className="text-sm font-semibold text-slate-900">{activeCase.afterCaption}</p>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                {activeCase.afterPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Footer CTA for Active Tab */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs">
        <p className="text-slate-600">
          Need honest advice for{' '}
          <strong className="font-semibold text-slate-800">{activeCase.tabLabel}</strong>
          {areaLabel ? ` in ${areaLabel}` : ''}? Every property is inspected first before quoting.
        </p>
        <a
          href={activeCase.serviceUrl}
          onClick={(e) => handleNav(e, activeCase.serviceUrl)}
          className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-800 underline underline-offset-4 whitespace-nowrap"
        >
          <span>Open Full {activeCase.tabLabel} Guide</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
