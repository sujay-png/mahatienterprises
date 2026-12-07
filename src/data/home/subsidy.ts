export interface SubsidyStat {
  value: string;
  label: string;
}

export interface SubsidyData {
  title: string;
  description: string;
  stats: SubsidyStat[];
  btnText: string;
  btnHref: string;
  bgIcon: string;
}

export const subsidyData: SubsidyData = {
  title: "Reliable Solar Suppliers",
  description: "As a trusted solar supplier in Udupi, Mahati Enterprises delivers high-efficiency solar energy solutions, heavy-duty UPS systems, and long-lasting batteries for homes, automotive needs, and industries. From turnkey rooftop solar installations to uninterrupted power backup solutions, we engineer systems built to perform for decades.\n\nWe specialize in designing, installing, and maintaining reliable solar power systems that improve energy efficiency and reduce electricity costs. Our team of experts delivers quality products, professional service, and dependable after-sales support tailored to every customer’s energy needs.",
  stats: [
    { value: "✅", label: "Get ₹30,000 per KW subsidy for your first 2 KW generated after the installation of solar power system" },
    { value: "✅", label: "Get an additional ₹18,000 per KW for capacity of 3 kW" },
    { value: "✅", label: "Maximum subsidy of ₹78,000 total if your system is above 3 KW — fully capped and guaranteed" },
    { value: "✅", label: "If you live in an apartment complex, your Housing Society (GHS/RWA) gets ₹18,000 per kW for common facilities including EV charging up to 500 kW capacity" }
  ],
  btnText: "Apply for Subsidy",
  btnHref: "/contact",
  bgIcon: "account_balance"
};
