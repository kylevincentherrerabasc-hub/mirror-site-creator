import { Plus } from "lucide-react";

interface ContentCardProps {
  image: string;
  title: string;
  description: string;
  thumbnails?: string[];
}

const ContentCard = ({ image, title, description, thumbnails }: ContentCardProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-6 py-8 border-b border-border last:border-b-0">
      <div className="md:w-1/3">
        <div className="card-content">
          <img src={image} alt={title} className="w-full h-48 object-cover" />
        </div>
        {thumbnails && thumbnails.length > 0 && (
          <>
            <div className="flex gap-2 mt-3">
              {thumbnails.map((thumb, index) => (
                <div key={index} className="card-content w-16 h-16">
                  <img src={thumb} alt={`${title} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-1">click to enlarge images</p>
          </>
        )}
      </div>
      <div className="md:w-2/3">
        <h3 className="text-xl font-heading text-primary mb-3">{title}</h3>
        <p className="text-foreground text-sm leading-relaxed mb-6">{description}</p>
        <button className="btn-circle">
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
};

export default ContentCard;
