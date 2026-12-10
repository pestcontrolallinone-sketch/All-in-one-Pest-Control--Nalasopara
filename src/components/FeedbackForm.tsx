import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BUSINESS } from '../data/business';

export default function FeedbackForm() {
  const [customerName, setCustomerName] = useState('');
  const [locality, setLocality] = useState('');
  const [serviceUsed, setServiceUsed] = useState('Cockroach Pest Control');
  const [rating, setRating] = useState('5 - Very Satisfied');
  const [comments, setComments] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2 || comments.trim().length < 10) {
      setError('Please enter your name and at least a short note about your visit.');
      return;
    }
    setError('');
    setSent(true);
  };

  if (sent) {
    const mailBody = encodeURIComponent(
      `Customer Name: ${customerName}\nLocality: ${locality}\nService: ${serviceUsed}\nRating: ${rating}\nFeedback: ${comments}`
    );
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-6 space-y-3">
        <div className="flex items-center gap-2 text-teal-800 font-semibold">
          <CheckCircle2 className="h-5 w-5" />
          <span>Feedback Ready to Submit</span>
        </div>
        <p className="text-sm text-slate-700">
          Thank you, {customerName}. Send this feedback directly to owner Vivek Kumar Jha at{' '}
          {BUSINESS.email} so our team can record your visit review.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
              `Customer Visit Feedback – ${locality || 'Service Visit'}`
            )}&body=${mailBody}`}
            className="inline-flex min-h-11 items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
          >
            Send Feedback via Email
          </a>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Edit Note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="font-display text-lg font-semibold text-slate-900">Share Your Visit Feedback</h3>
      <p className="text-sm text-slate-600">
        Completed a treatment with our Nalasopara, Vasai, Virar, or Naigaon team? Let us know how the visit went.
      </p>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fb-name" className="mb-1.5 block text-xs font-medium text-slate-700">
            Full Name
          </label>
          <input
            id="fb-name"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="fb-locality" className="mb-1.5 block text-xs font-medium text-slate-700">
            Suburb / Society
          </label>
          <input
            id="fb-locality"
            type="text"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            placeholder="e.g. Virar East, Naigaon"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="fb-service" className="mb-1.5 block text-xs font-medium text-slate-700">
            Service Received
          </label>
          <select
            id="fb-service"
            value={serviceUsed}
            onChange={(e) => setServiceUsed(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none"
          >
            <option>Cockroach Pest Control</option>
            <option>Bed Bug Pest Control</option>
            <option>Termite Control</option>
            <option>Rat &amp; Rodent Control</option>
            <option>Mosquito Control</option>
            <option>General Pest Control</option>
            <option>Commercial Pest Control / AMC</option>
          </select>
        </div>
        <div>
          <label htmlFor="fb-rating" className="mb-1.5 block text-xs font-medium text-slate-700">
            Experience Rating
          </label>
          <select
            id="fb-rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none"
          >
            <option>5 - Very Satisfied</option>
            <option>4 - Satisfied</option>
            <option>3 - Needs Follow-Up</option>
            <option>2 - Unsatisfied</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="fb-notes" className="mb-1.5 block text-xs font-medium text-slate-700">
          Your Honest Review
        </label>
        <textarea
          id="fb-notes"
          rows={3}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Share feedback on technician punctuality, safety explanation, and pest reduction..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-11 items-center rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
      >
        Submit Visit Feedback
      </button>
    </form>
  );
}
