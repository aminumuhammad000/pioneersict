export type FAQ = {
  id: string;
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    id: "f1",
    question: "Do you provide certificates after training?",
    answer:
      "Yes, every participant receives a recognized certificate of completion after successfully finishing their training program.",
  },
  {
    id: "f2",
    question: "How long are the courses?",
    answer:
      "Most courses last between 2–3 months, depending on the program. Business center services are available daily.",
  },
  {
    id: "f3",
    question: "Can I learn online or remotely?",
    answer:
      "Currently, most of our training is in-person for hands-on experience. However, we are working on online modules.",
  },
  {
    id: "f4",
    question: "Do you offer job placement support?",
    answer:
      "Yes, we provide mentorship, freelancing guidance, and connect our best students with job opportunities.",
  },
];

export default faqs;
