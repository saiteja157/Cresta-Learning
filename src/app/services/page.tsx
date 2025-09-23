import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";

const ServicesPage = () => {
  const servicesData = [
    {
      title: "Trial Class",
      description:
        "Experience the power of personalized learning with our free one-on-one trial class. Perfect for beginners, this interactive session introduces the fundamentals of chess from basic moves to early strategies guided step-by-step by an expert coach. Designed to ignite curiosity and build confidence from the very first move.",
      image: "/images/services/A young student sitt.jpg",
      link: "/services/start-trial",
    },
    {
      title: "Foundational Chess Class",
      description:
        "Lay a strong strategic base through our private foundational sessions. Ideal for learners at any level, these one-on-one classes focus on core concepts, tactical thinking, and consistent skill development all in a highly personalized format. Build your chess mindset in a supportive, goal-oriented environment.",
      image: "/images/services/Group.jpg",
      link: "/services/group-class",
    },
    {
      title: "Advanced Chess Class",
      description:
        "Sharpen your competitive edge with our advanced private coaching. These customized sessions dive deep into high-level strategies, advanced openings, endgame techniques, and tournament preparation. Ideal for serious players, each class is tailored to your unique style, strengths, and growth trajectory.",
      image: "/images/services/A oneonone chess les (1).jpg",
      link: "/services/private-class",
    },
  ];

  return (
    <>
      <Breadcrumb
        pageName="Our Services"
        path={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
        description="At Cresta Learning, we offer expertly crafted chess training programs tailored for every stage of a learner’s journey. Whether you're just discovering the game or aiming to sharpen your competitive edge, our structured coaching approach blends strategy, discipline, and personalized guidance to help you grow with confidence."
      />
      <section className="py-16 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className={`mb-16 flex flex-col items-center lg:flex-row ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="lg:w-1/2">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover"
                  priority
                />
              </div>
              <div className="lg:w-1/2 lg:px-12">
                <h2 className="mt-6 text-2xl font-bold text-primary dark:text-white lg:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-lg text-body-color dark:text-gray-300">
                  {service.description}
                </p>
                <Link href={service.link} legacyBehavior>
                  <a className="mt-6 inline-block rounded-full bg-primary px-8 py-3 text-white transition hover:bg-opacity-90">
                    Start
                  </a>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
