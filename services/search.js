import { getListings } from './sheets.js';

/**
 * Filters listings based on search criteria
 * @param {Object} filters - Extracted filters from AI
 * @returns {Promise<Array>} - Filtered property listings
 */
export async function filterListings(filters) {
  const allListings = await getListings();

  if (!filters) return allListings;

  return allListings.filter(item => {
    let matches = true;

    // Filter by location (case-insensitive substring match)
    if (filters.location && item.location) {
      if (!item.location.toLowerCase().includes(filters.location.toLowerCase())) {
        matches = false;
      }
    }

    // Filter by max price
    if (filters.max_price && item.price) {
      if (item.price > filters.max_price) {
        matches = false;
      }
    }

    // Filter by bedrooms (exact match or at least)
    if (filters.bedrooms && item.bedrooms) {
      if (item.bedrooms < filters.bedrooms) {
        matches = false;
      }
    }

    // Filter by property type
    if (filters.property_type && item.property_type) {
      if (!item.property_type.toLowerCase().includes(filters.property_type.toLowerCase())) {
        matches = false;
      }
    }

    return matches;
  });
}
