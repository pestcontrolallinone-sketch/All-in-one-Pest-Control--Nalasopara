import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BRANCHES } from '../data/business';

interface InspectionFormProps {
  defaultArea?: string;
  defaultService?: string;
  defaultPropertyType?: string;
  defaultBranchId?: 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
}

export default function InspectionForm({
  defaultArea = '',
  defaultService = 'Cockroach Pest Control',
  defaultPropertyType = '1 BHK / 2 BHK Apartment',
  defaultBranchId = 'nalasopara',
}: InspectionFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(defaultArea);
  const [propertyType, setPropertyType] = useState(defaultPropertyType);
  const [service, setService] = useState(defaultService);
  const [branchId, setBranchId] = useState<'nalasopara' | 'vasai' | 'virar' | 'naigaon'>(defaultBranchId);
  const [notes, setNotes] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [referenceId, setReferenceId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setArea(defaultArea);
  }, [defaultArea]);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    setPropertyType(defaultPropertyType);
  }, [defaultPropertyType]);

  useEffect(() => {
    setBranchId(defaultBranchId);
  }, [defaultBranchId]);

  const isCommercialMode = /Hotel|Restaurant|Kitchen|Cafe|Bakery|Society|Building|Mall|Office|Shop|Warehouse|Godown|Factory|Industrial|Hospital|Clinic|School|College|Hostel|Bank|Gym|Salon|Spa|Cinema|Banquet|Temple|Commercial/i.test(
    `${propertyType} ${service}`
  );

  const switchMode = (mode: 'residential' | 'commercial') => {
    if (mode === 'commercial') {
      setService('Commercial Pest Control / AMC');
      setPropertyType('Hotel / Restaurant / Commercial Kitchen');
    } else {
      setService('Residential Pest Control');
      setPropertyType('1 BHK / 2 BHK Apartment');
    }
  };

  const selectedBranch = BRANCHES[branchId];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name so our branch coordinator can address your request.');
      return;
    }
    if (cleanedPhone.length < 10 || cleanedPhone.length > 13) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (area.trim().length < 2) {
      setError('Please enter your locality or society name.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const resp = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanedPhone,
          area: area.trim(),
          propertyType,
          service,
          branchId,
          notes: notes.trim(),
          companyWebsite,
        }),
      });
      if (resp.ok) {
        const data = (await resp.json()) as { ok?: boolean; referenceId?: string };
        if (data?.referenceId) {
          setReferenceId(data.referenceId);
        }
      }
    } catch {
      // Keep direct WhatsApp/Call fallback active seamlessly even offline
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  if (submitted) {
    const refText = referenceId ? `\nRef ID: ${referenceId}` : '';
    const whatsappMessage = encodeURIComponent(
      `Hello All In One Pest Control (${selectedBranch.shortName}),${refText}\nName: ${name}\nPhone: ${phone}\nLocality: ${area}\nProperty: ${propertyType}\nService: ${service}${notes ? `\nNotes: ${notes}` : ''}`
    );
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-700" />
          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Inspection Request Ready for {selectedBranch.name}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              Thank you, {name}.{referenceId ? ` Reference ${referenceId} prepared.` : ''} Send your details directly to our {selectedBranch.shortName} coordinator via WhatsApp or call now to lock in your preferred arrival window.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`https://wa.me/${selectedBranch.phoneDigits}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>
              <a
                href={`tel:${selectedBranch.phoneDigits}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-teal-700" />
                Call {selectedBranch.phone}
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Edit Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const directWhatsappMessage = encodeURIComponent(
    [
      `Hello All In One Pest Control (${selectedBranch.shortName}),`,
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      area.trim() ? `Locality: ${area.trim()}` : null,
      `Property: ${propertyType}`,
      `Service: ${service}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join('\n')
  );
  const directWhatsappHref = `https://wa.me/${selectedBranch.phoneDigits}?text=${directWhatsappMessage}`;

  return (
    <form onSubmit={handleSubmit} className="premium-surface space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="insp-company-website">Leave this field blank</label>
        <input
          id="insp-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>
      <div className="space-y-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900">
            {isCommercialMode ? 'Commercial Contract & AMC Quotation' : 'Book Home Inspection & Quote'}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {isCommercialMode
              ? 'Request site inspection, FSSAI/HACCP audit logs, and monthly, quarterly, or yearly AMC pricing.'
              : 'Share your flat size, locality, and pest issue for an upfront residential quote.'}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => switchMode('residential')}
            className={`min-h-9 rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
              !isCommercialMode
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Home / Residential
          </button>
          <button
            type="button"
            onClick={() => switchMode('commercial')}
            className={`min-h-9 rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
              isCommercialMode
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Commercial / Society AMC
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="insp-name" className="mb-1.5 block text-xs font-medium text-slate-700">
            Your Name
          </label>
          <input
            id="insp-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Patil"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
        </div>

        <div>
          <label htmlFor="insp-phone" className="mb-1.5 block text-xs font-medium text-slate-700">
            Mobile Number
          </label>
          <input
            id="insp-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
        </div>

        <div>
          <label htmlFor="insp-branch" className="mb-1.5 block text-xs font-medium text-slate-700">
            Nearest Dispatch Branch
          </label>
          <select
            id="insp-branch"
            value={branchId}
            onChange={(e) =>
              setBranchId(e.target.value as 'nalasopara' | 'vasai' | 'virar' | 'naigaon')
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          >
            <option value="nalasopara">Nalasopara Branch / Mumbai / Thane / Mira-Bhayandar / Palghar (+91 7250384494)</option>
            <option value="vasai">Vasai Branch (+91 85418 12412)</option>
            <option value="virar">Virar Branch (+91 9031917407)</option>
            <option value="naigaon">Naigaon Branch (+91 9650816145)</option>
          </select>
        </div>

        <div>
          <label htmlFor="insp-area" className="mb-1.5 block text-xs font-medium text-slate-700">
            Locality / Building Name
          </label>
          <input
            id="insp-area"
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g. Yashvant Viva, Virar West, Borivali"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
        </div>

        <div>
          <label htmlFor="insp-service" className="mb-1.5 block text-xs font-medium text-slate-700">
            Service Needed
          </label>
          <select
            id="insp-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          >
            <option>Cockroach Pest Control</option>
            <option>Bed Bug Pest Control</option>
            <option>Termite Control</option>
            <option>Pre &amp; Post Construction Termite</option>
            <option>Rat &amp; Rodent Control</option>
            <option>Mosquito Control</option>
            <option>Ant / Lizard / Spider / Fly Control</option>
            <option>General Pest Control</option>
            <option>Residential Pest Control</option>
            <option>Apartment &amp; Housing Society Pest Control</option>
            <option>Restaurant &amp; Hotel Pest Control</option>
            <option>Office &amp; Shop Pest Control</option>
            <option>Warehouse &amp; Industrial Pest Control</option>
            <option>Commercial Pest Control / AMC</option>
          </select>
        </div>

        <div>
          <label htmlFor="insp-prop" className="mb-1.5 block text-xs font-medium text-slate-700">
            Property Type
          </label>
          <select
            id="insp-prop"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          >
            <optgroup label="Residential Properties">
              <option>1 RK / Empty Flat</option>
              <option>1 BHK / 2 BHK Apartment</option>
              <option>3 BHK / 4 BHK / Duplex / Penthouse</option>
              <option>Bungalow / Villa / Independent House</option>
              <option>Chawl / Row House / Kitchen Only</option>
              <option>Home Annual Maintenance Contract (AMC)</option>
            </optgroup>
            <optgroup label="Commercial, Hospitality & Society">
              <option>Hotel / Resort / Lodge / Guest House</option>
              <option>Restaurant / Commercial Kitchen / Cloud Kitchen</option>
              <option>Cafe / Bakery / Bar / Food Court</option>
              <option>Housing Society / Apartment Building AMC</option>
              <option>Office / Shop / Showroom / Mall / Supermarket</option>
              <option>Warehouse / Godown / Factory / Industrial Unit</option>
              <option>Hospital / Clinic / Medical Store</option>
              <option>School / College / Hostel / Bank</option>
              <option>Gym / Salon / Spa / Cinema / Banquet / Temple</option>
            </optgroup>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="insp-notes" className="mb-1.5 block text-xs font-medium text-slate-700">
          Additional Notes (Optional)
        </label>
        <textarea
          id="insp-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Mention preferred visit day, wooden frame issues, or kids/pets at home..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
        />
      </div>

      <div className="space-y-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 disabled:opacity-60 sm:w-auto"
        >
          {submitting ? 'Preparing Request...' : 'Prepare Inspection Request'}
        </button>

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
          <a
            href={`tel:${selectedBranch.phoneDigits}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-gold-400/40 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-900 whitespace-nowrap tabular-nums"
          >
            <Phone className="h-4 w-4 text-gold-300" />
            Call {selectedBranch.phone}
          </a>
          <a
            href={directWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Now ({selectedBranch.shortName})
          </a>
        </div>
      </div>
    </form>
  );
}
