import ceo from "../assets/ceo.jpeg";
import md from "../assets/cmo.jpeg"

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
};

const team: TeamMember[] = [
  {
    id: "t1",
    name: "Hassan Dan Kura",
    role: "Founder & CEO",
    image: ceo,
  },
  {
    id: "t2",
    name: "Hussain Dan Kura",
    role: "Managing Director",
    image: md,
  },
  {
    id: "t3",
    name: "Adeleke Adewale",
    role: "Operating Manager",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
  },
  {
    id: "t4",
    name: "Aliyu Usman",
    role: "Chief Technology Officer",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
  },
];

export default team;
