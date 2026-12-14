import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { site } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description:
    "SAP Datasphere Analyst with nearly two years of experience at Capgemini, focused on cloud data modeling, integration and analytics-ready data solutions.",
  url: getSiteUrl(),
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Capgemini",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sinhgad Institute of Technology, Lonavala",
  },
  knowsAbout: [
    "SAP Datasphere",
    "SAP Business Data Cloud",
    "SQL",
    "Data Modeling",
    "Data Engineering",
    "ETL / ELT",
    "SAP Analytics Cloud",
    "SAP S/4HANA",
  ],
  sameAs: [site.linkedin],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}
