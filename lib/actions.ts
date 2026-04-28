import type { Listing, SubmitFormData, ActionResult } from '@/types';

export async function getListings(): Promise<ActionResult<Listing[]>> {
  try {
    const res = await fetch('/api/listings', { cache: 'no-store' });
    const json = await res.json();
    if (!res.ok) {
      return { data: null, error: json.error || 'Failed to fetch listings.' };
    }
    return { data: json.data, error: null };
  } catch {
    return { data: null, error: 'Network error. Please try again.' };
  }
}

export async function submitListing(form: SubmitFormData): Promise<ActionResult<Listing>> {
  try {
    const res = await fetch('/api/listings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    if (!res.ok) {
      return { data: null, error: json.error || 'Failed to submit listing.' };
    }
    return { data: json.data, error: null };
  } catch {
    return { data: null, error: 'Network error. Please try again.' };
  }
}
