export interface FaqItem {
  id: string;
  question: string;
  answerText?: string;
  answerList?: string[];
}

export interface FaqData {
  title: string;
  items: FaqItem[];
}

export const faqData: FaqData = {
  title: "Frequently Asked Questions (FAQs)",
  items: [
    {
      id: "cleaning-frequency",
      question: "How often should you clean the solar panels?",
      answerText: "In places that are dusty, like many cities in India, cleaning them every two weeks is best. If you live in an area that's cleaner and greener, once a month is usually enough."
    },
    {
      id: "home-and-commercial-backup",
      question: "Do you provide solar power for home as well as commercial UPS and battery backup?",
      answerText: "Yes. Alongside turnkey solar power for home and industrial rooftop solar plants, we are authorized UPS battery dealers supplying online/offline UPS systems, lithium-ion storage, tubular inverter batteries, and automotive batteries."
    },
    {
      id: "maintenance-tips",
      question: "How do I maintain my rooftop solar panels for peak output?",
      answerList: [
        "Keep them clean: Regular washing every 2–3 weeks removes dust and bird droppings for maximum sunlight absorption.",
        "Correct Tilt: Ensure panels are mounted at the optimal south-facing tilt angle for coastal Karnataka.",
        "Visual Checks & Heat Management: Periodically inspect for loose wires or hotspots, and maintain an air gap beneath panels to prevent overheating."
      ]
    },
    {
      id: "whole-home-power",
      question: "Can solar panels power your whole home all year long?",
      answerText: "Yes, but there's a catch. Solar panels can meet your total yearly energy needs, but the amount of electricity they generate changes each month. In summer, you might produce more energy than you use, and that extra goes back to the grid. During monsoon season, you might generate less, so you'd need to pull some energy from the grid. To be completely self-sufficient 24/7 without relying on the grid, you'd need a costly battery storage system."
    },
    {
      id: "why-choose-mahati",
      question: "Why choose Mahati Enterprises as your solar supplier in Udupi?",
      answerText: "As one of the top solar suppliers in Udupi, Mahati Enterprises combines Tier-1 solar panels, smart hybrid inverters, and reliable UPS battery backup with complete MESCOM net-metering and PM Surya Ghar subsidy support under one roof."
    }
  ]
};
