import Layout from "@/components/Layout";
import ContentCard from "@/components/ContentCard";
import Pagination from "@/components/Pagination";
import pastriesMain from "@/assets/pastries-main.jpg";
import fruitSalad from "@/assets/fruit-salad.jpg";
import breadAssortment from "@/assets/bread-assortment.jpg";

const Services = () => {
  const services = [
    {
      image: pastriesMain,
      title: "Services Offered 1",
      description: "Our premium catering service brings restaurant-quality cuisine directly to your events. Whether you're planning an intimate dinner party or a grand celebration, our team of experienced chefs will create a customized menu that reflects your vision and delights your guests. We handle everything from menu planning and ingredient sourcing to preparation, presentation, and service. Our attention to detail ensures that every dish is prepared with the same care and precision you would find in our restaurant. Let us make your next event truly memorable with exceptional food and impeccable service.",
      thumbnails: [pastriesMain, pastriesMain, pastriesMain]
    },
    {
      image: fruitSalad,
      title: "Services Offered 2",
      description: "Transform your culinary skills with our professional cooking classes. Led by our expert chefs, these hands-on sessions cover everything from basic techniques to advanced cuisine preparation. Whether you want to master the art of French pastry, explore Asian flavors, or perfect your Italian pasta making, we have a class for you. Small group sizes ensure personalized attention, and you'll leave each session with new skills, recipes, and the confidence to recreate dishes at home. Corporate team-building sessions and private classes are also available upon request.",
      thumbnails: [fruitSalad, fruitSalad, fruitSalad]
    },
    {
      image: breadAssortment,
      title: "Services Offered 3",
      description: "Experience the convenience of gourmet meals delivered fresh to your door with our meal preparation service. Perfect for busy professionals, families, or anyone who appreciates fine food without the hassle of cooking. Our chefs prepare nutritious, delicious meals using the freshest seasonal ingredients. Choose from our rotating weekly menu or customize based on dietary preferences and restrictions. All meals are packaged for easy reheating while maintaining restaurant-quality taste and presentation. Subscription plans are available for regular deliveries, making healthy eating effortless.",
      thumbnails: [breadAssortment, breadAssortment, breadAssortment]
    }
  ];

  return (
    <Layout>
      <section className="py-4">
        {services.map((service, index) => (
          <ContentCard key={index} {...service} />
        ))}
      </section>
      <Pagination />
    </Layout>
  );
};

export default Services;
