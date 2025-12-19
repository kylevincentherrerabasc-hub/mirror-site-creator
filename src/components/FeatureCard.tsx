import { Plus } from "lucide-react";

interface FeatureCardProps {
  image: string;
  description: string;
  linkText: string;
}

const FeatureCard = ({ image, description, linkText }: FeatureCardProps) => {
  return (
    <div className="flex flex-col items-center">
      <div className="card-content mb-4">
        <img src={image} alt="Feature" className="w-full h-48 object-cover" />
      </div>
      <p className="text-sm text-foreground text-center mb-4 px-2">{description}</p>
      <button className="btn-circle mb-2">
        <Plus size={20} />
      </button>
      <a href="#" className="text-primary text-sm italic hover:underline">{linkText}</a>
    </div>
  );
};

export default FeatureCard;
