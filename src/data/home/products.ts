import solarPanelImg from "../../images/solar pannel2.png";
import appliancesImg from "../../images/Appliances.png";
import inverterBatteryImg from "../../images/inverter battery.png";

export interface ProductItem {
  id: string;
  title: string;
  description: string;
  image: any;
  alt: string;
  linkText: string;
  href: string;
}

export interface ProductsData {
  subtitle: string;
  title: string;
  catalogText: string;
  catalogHref: string;
  items: ProductItem[];
}

export const productsData: ProductsData = {
  subtitle: "WHAT WE SUPPLY",
  title: "Our Products",
  catalogText: "Products",
  catalogHref: "/solar-products",
  items: [
    {
      id: "solar-modules",
      title: "Solar Products",
      description: "Power your home or business with our advanced solar energy solutions designed for efficiency, reliability, and sustainability. As a premier solar supplier Udupi and among the most dependable solar dealers Udupi, we supply and install high-quality on-grid, off-grid, and hybrid rooftop solar panel systems, solar water heaters, heat pumps, and solar street lights suitable for residential, commercial, and industrial applications.",
      image: solarPanelImg,
      alt: "Solar Products",
      linkText: "Explore Solar Products",
      href: "/solar-products"
    },
    {
      id: "inverters-ups",
      title: "UPS Solutions",
      description: "Ensure uninterrupted power supply for your critical equipment with our reliable power backup solution range. From online UPS systems with zero switchover time for hospitals, servers, and offices to cost-effective offline UPS units for homes, we keep your operations running smoothly during grid outages.",
      image: appliancesImg,
      alt: "UPS Solutions",
      linkText: "Explore UPS Products",
      href: "/ups-solutions"
    },
    {
      id: "energy-storage",
      title: "Batteries",
      description: "As established UPS battery dealers in Udupi, we supply high-performance backup and storage batteries for rooftop solar systems, UPS units, automotive needs, and industrial equipment. Choose from long-lasting Lithium-ion (LiFePO4), deep-cycle tubular lead-acid, VRLA, and Sealed Lead Acid (SLA) batteries matched to your budget and runtime requirements.",
      image: inverterBatteryImg,
      alt: "Batteries",
      linkText: "Explore Batteries",
      href: "/batteries"
    }
  ]
};
