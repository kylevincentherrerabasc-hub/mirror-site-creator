import Layout from "@/components/Layout";
import FeatureCard from "@/components/FeatureCard";
import pastriesMain from "@/assets/pastries-main.jpg";
import fruitSalad from "@/assets/fruit-salad.jpg";
import breadAssortment from "@/assets/bread-assortment.jpg";
import heroHouse from "@/assets/hero-house.jpg";

const Index = () => {
  const features = [
    {
      image: pastriesMain,
      description: "Our signature pastry creations combine traditional techniques with modern flavors. Each piece is handcrafted with premium ingredients sourced from local suppliers.",
      linkText: "Click to read more"
    },
    {
      image: fruitSalad,
      description: "Fresh seasonal fruits carefully selected and prepared daily. Our fruit arrangements make perfect centerpieces for any occasion or healthy breakfast option.",
      linkText: "Click to read more"
    },
    {
      image: breadAssortment,
      description: "Artisan breads baked fresh every morning using traditional methods. From crusty baguettes to soft brioche, we offer a variety to complement any meal.",
      linkText: "Click to read more"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-heading text-primary mb-4">
            This is a FREE website template
          </h1>
          <p className="text-foreground mb-6 leading-relaxed">
            Welcome to Xayona, your premier destination for exceptional culinary experiences. 
            Our team of passionate chefs and food artisans craft each dish with meticulous 
            attention to detail. From our signature pastries to our fresh seasonal selections, 
            every item on our menu tells a story of quality and dedication.
          </p>
          <button className="btn-primary">
            Read more
          </button>
        </div>
        <div className="md:w-1/2">
          <img 
            src={heroHouse} 
            alt="Building something great" 
            className="w-full max-w-md mx-auto rounded shadow-card"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
