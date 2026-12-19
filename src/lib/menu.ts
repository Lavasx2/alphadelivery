export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // دج
  category: string;
  image?: string;
  popular?: boolean;
}

/** The menu lives in the database; the owner adds dishes from the dashboard. */
export const MENU_ITEMS: MenuItem[] = [];

export const RESTAURANT = {
  name: "Pizzology",
  tagline: "The Science of Pizza",
  // Delivery distance is measured from this point.
  lat: 35.4066917,
  lng: 8.1204584,
};

export function formatPrice(price: number) {
  return `${price.toLocaleString("ar-DZ")} دج`;
}
