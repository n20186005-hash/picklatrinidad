export interface VisitDetails {
  name: string;
  address: string;
  operator: string;
  access: string;
  transport: string;
  source: { label: string; url: string };
  mapsUrl: string;
  directionsUrl?: string;
  directionsLabel?: string;
  reviews?: { rating: number; count: number; date: string };
}

export const farmMapsUrl = 'https://maps.app.goo.gl/Kof8tjQ4s5DdZfnL7';

export const farmReviews = {
  rating: 4.3,
  count: 4105,
  date: 'October 2026',
};

export const farmVisit = {
  name: 'La Trinidad Strawberry Farm',
  address: 'Strawberry Farm Road, Barangay Betag, La Trinidad, Benguet',
  operator: 'Benguet State University oversees the farm property. Individual growers set picking availability and rates for their plots.',
  access: 'Use Strawberry Farm Road for the visitor stalls and farm approach. Walk into a picking plot only after checking with the grower.',
  transport: 'From Baguio, tell a La Trinidad jeepney driver you are getting off for Strawberry Farm in Betag. By taxi, ask for the Strawberry Farm Road drop-off.',
  source: { url: 'https://bsu.edu.ph/management-statement-04-30-2025/', label: 'Benguet State University' },
  mapsUrl: farmMapsUrl,
};
