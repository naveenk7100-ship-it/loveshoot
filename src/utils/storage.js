/**
 * Storage utility for Loveshoot Enquiries
 * Persists leads to localStorage under 'loveshoot_enquiries'
 */
import { INITIAL_DEMO_ENQUIRIES } from '../data';

const STORAGE_KEY = 'loveshoot_enquiries_v1';
const SEEDED_KEY = 'loveshoot_seeded_v1';

/**
 * Get all enquiries from localStorage.
 * Seeds initial demo enquiries only once if never initialized before.
 */
export function getStoredEnquiries() {
  try {
    const isSeeded = localStorage.getItem(SEEDED_KEY);
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!isSeeded || !stored) {
      // Seed initial dummy enquiries once
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEMO_ENQUIRIES));
      localStorage.setItem(SEEDED_KEY, 'true');
      return [...INITIAL_DEMO_ENQUIRIES];
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [...INITIAL_DEMO_ENQUIRIES];
  } catch (err) {
    console.error('Failed to read from localStorage:', err);
    return [...INITIAL_DEMO_ENQUIRIES];
  }
}

/**
 * Save a newly submitted enquiry.
 * Prepends the new enquiry so it appears at the top.
 */
export function saveNewEnquiry(enquiry) {
  try {
    const current = getStoredEnquiries();
    const updated = [enquiry, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to save enquiry:', err);
    return [];
  }
}

/**
 * Update the status of an existing enquiry.
 * Allowed statuses: "New" | "Contacted" | "Booked" | "Lost"
 */
export function updateEnquiryStatus(id, newStatus) {
  try {
    const current = getStoredEnquiries();
    const updated = current.map((item) =>
      item.id === id ? { ...item, status: newStatus, updatedAt: new Date().toISOString() } : item
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to update enquiry status:', err);
    return [];
  }
}

/**
 * Delete an enquiry by id.
 */
export function deleteEnquiry(id) {
  try {
    const current = getStoredEnquiries();
    const updated = current.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to delete enquiry:', err);
    return [];
  }
}

/**
 * Reset enquiries back to initial demo data.
 */
export function resetToDemoData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEMO_ENQUIRIES));
    localStorage.setItem(SEEDED_KEY, 'true');
    return [...INITIAL_DEMO_ENQUIRIES];
  } catch (err) {
    console.error('Failed to reset demo data:', err);
    return [...INITIAL_DEMO_ENQUIRIES];
  }
}
