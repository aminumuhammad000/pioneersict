import ogit from "../assets/ogit logo.jpg"
import jamb from "../assets/jamb.jpeg"
import federal from "../assets/federal.jpeg"
import gallaxy from "../assets/gallaxy.png"

export type Partner = {
  id: string;
  name: string;
  logo: string;
};

const partners: Partner[] = [
  // Global Tech Companies
  {
    id: "p2",
    name: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  },
  {
    id: "p3",
    name: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
  {
    id: "p4",
    name: "OGiT",
    logo: ogit,
  },

  // Nigerian Government Agencies
  {
    id: "p5",
    name: "NITDA (National Information Technology Development Agency)",
    logo: jamb,
  },
  {
    id: "p6",
    name: "Galaxy Backbone",
    logo: gallaxy,
  },
  {
    id: "p7",
    name: "Federal Ministry of Communications and Digital Economy",
    logo: federal,
  },
];

export default partners;
