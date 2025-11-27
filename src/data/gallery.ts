import ogit from "../assets/ogitpatner.jpeg";
import students2 from "../assets/students 2.jpeg"
import students3 from "../assets/students.jpeg"
import ideas from "../assets/ideas 1.jpeg"
import ideas2 from "../assets/ideas 2.jpeg"
import cbt from "../assets/ctbt 3.jpeg"
import meeting from "../assets/meeting.jpeg";

export type GalleryItem = {
  id: string;
  image: string;
  caption: string;
};2

const gallery: GalleryItem[] = [
  {
    id: "g1",
    image: cbt,
    caption: "ICT Training Session",
  },
  {
    id: "g2",
    image: meeting,
    caption: "",
  },
  {
    id: "g3",
    image: students2,
    caption: "Graduation Ceremony of kids summer computer training",
  },
    {
    id: "g3",
    image: students3,
    caption: "Graduation Ceremony of kids summer computer training",
  },
  {
    id: "g4",
    image: ideas,
    caption: "Digital Skill Training Sponsored by World Bank",
  },
    {
    id: "g4",
    image: ideas2,
    caption: "Digital Skill Training Sponsored by World Bank",
  },
  {
    id: "g5",
    image: ogit,
    caption: "PioneersICT signing MOU with OGiT",
  },
];


export default gallery;
