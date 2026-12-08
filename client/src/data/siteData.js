import { businessData } from './businessData';
import { packagesData } from './packagesData';
import { destinationsData } from './destinationsData';

export function whatsappBooking(message = '') {
  const text = encodeURIComponent(message || `Hello ${businessData.name},`);
  return `${businessData.whatsappHref}?text=${text}`;
}

export const tours = packagesData;
export const destinations = destinationsData;
