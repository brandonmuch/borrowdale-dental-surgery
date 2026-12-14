import Image from "next/image";
import Link from "next/link";

type ServiceCardProps = {
  title: string;
  summary: string;
  image: string;
  alt: string;
};

export function ServiceCard({ title, summary, image, alt }: ServiceCardProps) {
  return (
    <Link href="/services" className="service-card">
      <div className="service-card__image">
        <Image src={image} alt={alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" />
      </div>
      <div className="service-card__content">
        <h3>{title}</h3>
        <p>{summary}</p>
        <span className="service-card__link">Explore service</span>
      </div>
    </Link>
  );
}
