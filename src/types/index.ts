export interface RouteStop {
  city: string;
  isMain: boolean;
}

export interface TravelPackage {
  id: string;
  title: string;
  location: string;
  country: string;
  image: string;
  rating: number;
  reviewCount: number;
  price: number;
  currency: string;
  duration: string;
  dateRange: string;
  description: string;
  highlights: string[];
  inclusions: string[];
  isFavorite: boolean;
  route: RouteStop[];
  badge?: string;
}

export type RootStackParamList = {
  Home: undefined;
  Details: { package: TravelPackage };
};
