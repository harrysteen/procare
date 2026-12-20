import Link from "next/link";
import Reveal from "./Reveal";
import { ArrowRightIcon } from "./Icons";

type Service = { title: string; text: string; img: string; alt: string; href: string };

export default function ServiceCard({ s }: { s: Service }) {
  return (
    <Reveal animation="fadeInUp" className="service-card">
      <div className="service-img">
        <img src={s.img} alt={s.alt} />
      </div>
      <h2 className="service-title">{s.title}</h2>
      <div className="service-text">
        <p>{s.text}</p>
      </div>
      <div className="service-link-wrap">
        <Link className="service-link" href={s.href}>
          <span>View More</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </Reveal>
  );
}
