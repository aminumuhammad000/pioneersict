export type Testimonial = {
  id: string;
  name: string;
  role: string;
  message: string;
  image?: string; // optional avatar/photo
};

const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Amina Yusuf",
    role: "Web Development Graduate",
    message:
      "PioneersICT gave me the skills and confidence to start freelancing online. Within 3 months, I got my first international client.",
    image: "https://i.pravatar.cc/80?img=5",
  },
  {
    id: "t2",
    name: "Mohammed Ali",
    role: "Graphic Design Student",
    message:
      "The training was practical and hands-on. Now I design logos and flyers for small businesses in my area.",
    image: "https://i.pravatar.cc/80?img=8",
  },
  {
    id: "t3",
    name: "Khadija Sani",
    role: "Entrepreneur",
    message:
      "I used the business center services for printing and online registration. The team is professional and very reliable.",
    image: "https://i.pravatar.cc/80?img=12",
  },
];

export default testimonials;
