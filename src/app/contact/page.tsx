import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cresta Learning",
  // other metadata
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        path={[
          { name: "Home", href: "/" },
          { name: "Support", href: "/contact" },
        ]}
        pageName="Let's Connect"
        description="At Cresta Learning, communication is part of our commitment to quality. If you're exploring our programs or already learning with us, we’re here to ensure your experience is smooth, informed, and rewarding. Reach out and expect thoughtful, timely support."
      />

      <Contact />
    </>
  );
};

export default ContactPage;
