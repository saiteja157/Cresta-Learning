import ChessTrainer from "./trainer";
import Breadcrumb from "../../components/Common/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cresta Learning",
};

const AboutPage = () => {
  const trainerData = {
    image:
      "https://cdn.shopify.com/s/files/1/0031/8878/5201/files/disadvantages-of-chess_1024x1024.jpg?v=1676969517",
      
    biography: {
      title: "Our Purpose",
      content:
        "Our journey began with chess — a game that mirrors life through foresight, patience, and smart decision-making. But our vision extends far beyond it. At Cresta, every session is a step toward developing a sharper mind, stronger personality, and a winner’s mindset that applies to all walks of life. We aim to create a global learning space where strategy meets character, and passion meets precision.",
      details: [
        {
          subtitle: "Why Cresta Learning?",
          content: [
            "One-on-One Expert Coaching: Students receive undivided attention and personalized instruction.",
            "Mentorship Beyond the Board: We focus not just on skills but on mindset, sportsmanship, and long-term growth.",
            "Curriculum with Depth: Every lesson is layered, structured, and designed for progressive mastery.",
            "Global Standards: Our teaching approach blends academic discipline with real-world application — preparing learners for both school and life.",
          ],
        },
        {
          subtitle: "Our Vision",
          content:
            "To cultivate confident, discerning thinkers across all ages by offering deeply engaging, thoughtfully structured learning experiences in chess and beyond — designed to sharpen cognitive ability, build mental resilience, and instill a mindset for lifelong growth.",
        },
        {
          subtitle: "Our Mission",
          content:
            "To advance cognitive education through immersive, personalized programs that nurture strategic thinking, mental agility, and a winner’s mindset—starting with chess and evolving into disciplines that shape resilient, intelligent individuals.",
        },
        {
          subtitle: "Our Core Beliefs",
          content: [
            "Discipline builds confidence.",
            "Clarity fuels strength.",
            "Every child can master their path.",
          ],
        },
      ],
    },
    achievements: {
      title: "What We Offer",
      content:
        "Currently, we specialize in personalized, one-on-one online chess coaching for students of all levels — from beginners to competitive players. Each class is tailored to the student’s pace, personality, and goals.\n\nAs we grow, Cresta Learning will expand into a wider range of mind-enriching disciplines including:",
      list: [
        "Abacus Training",
        "Aptitude Building",
        "Logic & Puzzle Solving",
        "Mathematical Thinking",
      
    
      ],
    },
    programs: {
      title: "Training Programs",
      list: [
        {
          title: "Beginner's Course",
          description: "An introductory course for new chess players.",
        },
        {
          title: "Advanced Tactics",
          description: "A course focused on advanced strategies and tactics.",
        },
      ],
    },
  };

  return (
    <>
      <Breadcrumb
        path={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        pageName="About Cresta Learning"
        subline="Strategic Minds Begin Here"
        description="At Cresta Learning, we don’t just teach chess, we build thinkers, sharpen minds, and nurture individuals who are equipped to excel both on the board and beyond. Founded by a team of educators and strategists, Cresta was born from the belief that intellectual strength, discipline, and clarity can be cultivated through structured, high-quality learning experiences."
      />
      <ChessTrainer data={trainerData} />
    </>
  );
};

export default AboutPage;
