import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Management Team",
  description: "Meet the founders and management team behind Genovity.",
  alternates: { canonical: "/team/" },
};

const leaders = [
  { name: "Ehab Omran", role: "Founder & Chief Executive Officer", image: "https://genovity.com/wp-content/uploads/2023/06/Ehab-Omran.jpg", bio: "Ehab has more than 30 years of experience in the IT sector, spanning technical and support services, direct sales, executive management and business development.", linkedin: "https://www.linkedin.com/in/ehab-omran-98946070/" },
  { name: "Tarek Hassanein", role: "Founder & Chief Commercial Officer", image: "https://genovity.com/wp-content/uploads/2023/06/Tarek-Hassanein.jpg", bio: "Tarek brings more than 30 years of experience across software development, technical customer support, systems management, IT project management and human resources management.", linkedin: "https://www.linkedin.com/in/tarek-hassanein-69722399/" },
  { name: "Magdy Kamal", role: "Founder & Chief Human Resources Officer", image: "https://genovity.com/wp-content/uploads/2023/06/Magdy-Kamal-360x360.jpg", bio: "Magdy brings practical experience in software engineering, project management and technology solutions implementation across telecom, banking, higher education and government.", linkedin: "https://www.linkedin.com/in/magdy-kamal-47007b11/" },
  { name: "George Sabri", role: "Founder & Chief Technology Officer", image: "https://genovity.com/wp-content/uploads/2023/06/George-Sabri-360x360.jpg", bio: "George has more than 20 years of information and communications technology experience, focused on the telecommunications industry.", linkedin: "https://www.linkedin.com/in/georgessabri/" },
  { name: "Hani Farahat", role: "Founder & Director of Projects Delivery", image: "https://genovity.com/wp-content/uploads/2023/06/Screenshot-35-360x360.png", bio: "Hani has more than 20 years of information and communications technology experience, focused on the telecommunications industry and project delivery.", linkedin: "https://www.linkedin.com/in/hani-farahat-1b96b5213/" },
];

export default function TeamPage() {
  return (
    <>
      <section className="team-hero">
        <div className="team-hero-photo" role="img" aria-label="Technology professionals collaborating in a modern workplace" />
        <div className="team-hero-shade" />
        <div className="container team-hero-content">
          <p className="eyebrow">THE PEOPLE BEHIND GENOVITY</p>
          <h1>Experience that moves technology forward.</h1>
          <p>Meet the founders whose combined experience spans software engineering, technology services, telecommunications and business leadership.</p>
        </div>
      </section>
      <section className="section section-light team-leadership">
        <div className="container">
          <div className="team-heading">
            <div><p className="eyebrow">LEADERSHIP</p><h2>Meet our management team.</h2></div>
            <p>Our leadership team brings together commercial, technical and operational experience built across the information technology sector.</p>
          </div>
          <div className="team-grid">
            {leaders.map((person, index) => (
              <article className={"team-person team-person-" + (index + 1)} key={person.name}>
                <div className="team-person-photo">
                  <Image src={person.image} alt={person.name + ", " + person.role + " at Genovity"} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" unoptimized style={{ objectFit: "cover", objectPosition: "center top" }} />
                </div>
                <div className="team-person-copy">
                  <p className="team-person-index">0{index + 1} / GENOVITY LEADERSHIP</p>
                  <h3>{person.name}</h3>
                  <p className="team-person-role">{person.role}</p><a className="team-person-link" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn profile <ArrowUpRight size={14} aria-hidden="true" /></a>
                  <p>{person.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="team-culture">
        <div className="team-culture-image" role="img" aria-label="Colleagues working together around a table" />
        <div className="team-culture-copy">
          <p className="eyebrow">ONE TEAM. SHARED RESPONSIBILITY.</p>
          <h2>Good technology is built by people who take ownership.</h2>
          <p>Across engineering, consulting and support, Genovity brings people together around practical business needs and accountable delivery.</p>
          <Link className="button button-light" href="/contact/">Talk to our team <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
