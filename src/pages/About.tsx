import Layout from "@/components/Layout";
import FeatureCard from "@/components/FeatureCard";
import pastriesMain from "@/assets/pastries-main.jpg";
import fruitSalad from "@/assets/fruit-salad.jpg";
import breadAssortment from "@/assets/bread-assortment.jpg";

const About = () => {
  const features = [
    {
      image: pastriesMain,
      description: "Our culinary team brings decades of combined experience to every creation. We believe in honoring traditional recipes while embracing innovation.",
      linkText: "Click to read more"
    },
    {
      image: fruitSalad,
      description: "We partner with local farms to bring you the freshest seasonal produce. Our commitment to quality starts with the ingredients we choose.",
      linkText: "Click to read more"
    },
    {
      image: breadAssortment,
      description: "From intimate gatherings to large celebrations, our catering services bring restaurant-quality food to your special occasions.",
      linkText: "Click to read more"
    }
  ];

  return (
    <Layout>
      {/* About Content */}
      <section className="py-8 max-w-4xl">
        <div className="mb-6">
          <h2 className="font-heading font-bold text-foreground mb-2">We Have Free Templates for Everyone</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Our culinary templates are created with inspiration, checked for quality and originality, and meticulously prepared and presented. 
            What's more, they're absolutely delicious! You can do a lot with them. You can modify them. You can use them to create 
            memorable dining experiences for your guests, so long as you agree with the <a href="#" className="text-link">Terms of Use</a>. 
            You can even remove all our links if you want to.
          </p>
        </div>

        <div className="mb-6">
          <h2 className="font-heading font-bold text-foreground mb-2">We Have More Recipes for You</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Looking for more culinary inspiration? Just browse through all our <a href="#" className="text-link">Recipe Collection</a> and 
            find what you're looking for. But if you don't find any recipe you can use, you can try our <a href="#" className="text-link">Custom Menu Design</a> service 
            and tell us all about it. Maybe you're looking for something different, something special. And we love the challenge of 
            doing something different and something special.
          </p>
        </div>

        <div className="mb-6">
          <h2 className="font-heading font-bold text-foreground mb-2">Be Part of Our Community</h2>
          <p className="text-foreground text-sm leading-relaxed">
            If you're experiencing any questions or concerns about our culinary offerings, join the discussion 
            <a href="#" className="text-link"> on our forum</a> and meet other people in the community who share 
            the same passion for exceptional food experiences.
          </p>
        </div>

        <div className="mb-8">
          <h2 className="font-heading font-bold text-foreground mb-2">Restaurant Details</h2>
          <p className="text-foreground text-sm">Version 2</p>
          <p className="text-foreground text-sm leading-relaxed">
            Menu details, discussion and updates for this <a href="#" className="text-link">Culinary Experience</a>.<br />
            Restaurant design by <a href="#" className="text-link">Xayona Culinary Team</a>.
          </p>
          <p className="text-foreground text-sm mt-2">
            Please feel free to explore our menu and discover the flavors that make us unique.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default About;
