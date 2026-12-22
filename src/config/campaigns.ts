export type Campaign = {
  id: string;
  label: string;
  message: string;
  href?: string;
  startsAt?: string;
  endsAt?: string;
  active: boolean;
};

/**
 * Configurable marketing banners.
 * Add only owner-approved campaigns, launches, or verified limited-time offers.
 * Never add fake discounts, urgency, or countdown timers.
 */
export const campaigns: Campaign[] = [];

export function getActiveCampaigns(now = new Date()): Campaign[] {
  return campaigns.filter((c) => {
    if (!c.active) return false;
    if (c.startsAt && new Date(c.startsAt) > now) return false;
    if (c.endsAt && new Date(c.endsAt) < now) return false;
    return true;
  });
}
