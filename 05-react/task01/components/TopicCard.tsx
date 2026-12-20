import Link from "next/link";
import Icon, { type IconName } from "./Icon";

type TopicCardProps = {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: IconName;
  tag: string;
};

export default function TopicCard({ number, title, description, href, icon, tag }: TopicCardProps) {
  return (
    <Link href={href} className="topic-card group">
      <div className="card-top"><span className="topic-icon"><Icon name={icon}/></span><span className="card-number">{number}</span></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-bottom"><span>{tag}</span><Icon name="arrow" /></div>
    </Link>
  );
}
