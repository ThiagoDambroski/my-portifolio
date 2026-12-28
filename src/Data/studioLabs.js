import localDetail from "../assets/images/lips-lab/locallipslab-detail.png";
import baseDetail from "../assets/images/lips-lab/lipslablocalbase-detail.png";
import reactIcon from "../assets/images/icon/programs icon/react.png";
import local from "../assets/images/lips-lab/locallipslab.png";
import base from "../assets/images/lips-lab/lipslablocalbase.png";

export const localLab = {
  id: 8,
  title: "Lips Lab Local | React",
  description: "I built a tablet app for Lips Lab’s Lisbon studio. Customers choose a lipstick or gloss, mix shades and compare colours before sending their formula to the lab. Staff can manage products and switch to group sessions.",
  images: [local, localDetail],
  type: 2,
  navLink: "/local-lab",
  iconImage: reactIcon,
  informationPage: { siteLink: "https://locallipslab.netlify.app/" },
};

export const baseLab = {
  id: 9,
  title: "Lips Lab Base | React",
  description: "I built a tablet app that recommends foundation formulas. It weighs each customer’s skin type, needs and preferred finish to suggest a match.",
  images: [base, baseDetail],
  type: 2,
  navLink: "/base-lab",
  iconImage: reactIcon,
  informationPage: { siteLink: "https://lipslablocalbase.netlify.app/" },
};
