// lib/api.ts
export async function getTestimonials() {
  const res = await fetch('/api/testimonials');
  if (!res.ok) throw new Error('Failed to fetch testimonials');
  return res.json();
}

export async function getFaqs() {
  const res = await fetch('/api/faqs');
  if (!res.ok) throw new Error('Failed to fetch FAQs');
  return res.json();
}

export async function getPrograms() {
  const res = await fetch('/api/programs');
  if (!res.ok) throw new Error('Failed to fetch programs');
  return res.json();
}

export async function submitLead(data: any) {
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to submit lead');
  return res.json();
}
