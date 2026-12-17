export interface CityProductLink {
  label: string;
  url: string;
}

export interface CityLink {
  name: string;
  slug: string;
  url: string;
  links: CityProductLink[];
}

const locations = [
  { name: "Udupi", slug: "udupi" },
  { name: "Manipal", slug: "manipal" },
  { name: "Mulki", slug: "mulki" },
  { name: "Moodabidri", slug: "moodabidri" },
  { name: "Mangalore", slug: "mangalore" },
  { name: "Hubli", slug: "hubli" },
];

export const siteMapCities: CityLink[] = locations.map(({ name, slug }) => ({
  name,
  slug,
  url: `/solar-suppliers-in-${slug}`,
  links: [
    { label: `Solar suppliers in ${name}`, url: `/solar-suppliers-in-${slug}` },
    { label: `UPS dealers in ${name}`, url: `/ups-dealers-in-${slug}` },
    { label: `Battery dealers in ${name}`, url: `/battery-dealers-in-${slug}` },
  ],
}));


export interface ProductCategory {
  name: string;
  icon: string;
  links: CityProductLink[];
}

const productConfigs = [
  { name: "Solar Products", icon: "wb_sunny", prefix: "solar-suppliers-in" },
  { name: "UPS Products", icon: "bolt", prefix: "ups-dealers-in" },
  { name: "Batteries", icon: "battery_charging_full", prefix: "battery-dealers-in" },
];

export const siteMapProducts: ProductCategory[] = productConfigs.map(({ name, icon, prefix }) => ({
  name,
  icon,
  links: locations.map(({ name: cityName, slug }) => ({
    label: cityName,
    url: `/${prefix}-${slug}`,
  })),
}));
