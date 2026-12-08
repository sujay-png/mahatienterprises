export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ServicesData {
  title: string;
  subtitle?: string;
  items: ServiceItem[];
}

export const servicesData: ServicesData = {
  title: "Our Services",
  subtitle: "As a full-service solar supplier, we manage every stage of your solar solutions project from feasibility to commissioning:",
  items: [
    {
      id: "viability-studies",
      icon: "analytics",
      title: "Viability Studies",
      description: "Detailed rooftop shading analysis, load assessment, and ROI evaluation for solar power for home and business setups."
    },
    {
      id: "site-specific-design",
      icon: "architecture",
      title: "Site-specific Design",
      description: "Custom rooftop solar and ground-mounted designs tailored to your property's unique dimensions and structural requirements."
    },
    {
      id: "engineering",
      icon: "engineering",
      title: "Engineering",
      description: "Precision electrical and mechanical engineering built for coastal weather durability and maximum daily unit generation."
    },
    {
      id: "permitting",
      icon: "description",
      title: "Permitting",
      description: "Complete handling of MESCOM technical feasibility, net-metering documentation, and PM Surya Ghar subsidy approvals."
    },
    {
      id: "equipment-procurement",
      icon: "inventory_2",
      title: "Equipment Procurement",
      description: "Sourcing Tier-1 solar panels, smart inverters, and certified battery storage components for your project."
    },
    {
      id: "sitework-and-construction",
      icon: "construction",
      title: "SiteWork & Construction",
      description: "Safe mounting structure fabrication and civil preparation for residential, commercial, and industrial roofs."
    },
    {
      id: "installation",
      icon: "build",
      title: "Installation",
      description: "Expert installation of solar panels, inverters, and power backup solution wiring by certified local technicians."
    },
    {
      id: "commissioning",
      icon: "check_circle",
      title: "Commissioning",
      description: "System testing, grid synchronization, bidirectional meter setup, and final safety inspections before go-live."
    },
    {
      id: "rooftop-systems",
      icon: "roofing",
      title: "Rooftop Systems",
      description: "Efficient rooftop solar installations designed for residential homes, apartments, and commercial buildings."
    },
    {
      id: "ground-mounted-systems",
      icon: "solar_power",
      title: "Ground Mounted Systems",
      description: "Scalable ground-mounted solar arrays for large properties, institutions, and industrial sites."
    }
  ]
};
