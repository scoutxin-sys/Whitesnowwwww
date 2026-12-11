import type { Place, PlacesData } from '../types/route';
import data from '../../data/places.json';

const placesData = data as PlacesData;

export const placesCheckedAt = placesData.checkedAt;
export const places: Place[] = placesData.places;

export function getPlace(id: string): Place | undefined {
  return places.find((p) => p.id === id);
}
