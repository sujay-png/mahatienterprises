import ctaBannerImg from '../../images/cta  banner image.webp';

export interface BannerCtaData {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  bgImageUrl: string;
}

export const bannerCtaData: BannerCtaData = {
  title: "Switch to solar today!",
  description: "Take the first step toward a greener, more sustainable future with reliable renewable energy solutions designed just for you.",
  buttonText: "Get In Touch",
  buttonLink: "/contact",
  bgImageUrl: ctaBannerImg.src
};
