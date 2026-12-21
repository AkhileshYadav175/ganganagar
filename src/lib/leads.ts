/**
 * Call-back requests from the home hero form.
 *
 * ⚠️ For now they are only saved in the visitor's own browser (localStorage),
 * so the business does NOT receive them yet. Before launch, also send each
 * lead to a server (an API route, Google Sheet, CRM or email service) in
 * `saveLead` below.
 */
export type Lead = {
  id: string;
  name: string;
  /** 10-digit Indian mobile number, without +91 */
  phone: string;
  address: string;
  createdAt: string;
};

export const LEADS_KEY = "ganganagar-leads";

export function readLeads(): Lead[] {
  try {
    const raw = window.localStorage.getItem(LEADS_KEY);
    const list: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? (list as Lead[]) : [];
  } catch {
    return [];
  }
}

/** Short reference the customer can quote on a call, e.g. GT-4821. */
function makeId() {
  return `GT-${Math.floor(1000 + Math.random() * 9000)}`;
}

/** Adds the lead to localStorage and returns it. Saving never blocks the thank-you screen. */
export function saveLead(data: Omit<Lead, "id" | "createdAt">): Lead {
  const lead: Lead = { ...data, id: makeId(), createdAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(LEADS_KEY, JSON.stringify([...readLeads(), lead]));
  } catch {
    // Storage full or blocked (private mode): the thank-you screen still shows.
  }
  return lead;
}
