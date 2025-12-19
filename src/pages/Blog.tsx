import Layout from "@/components/Layout";
import ContentCard from "@/components/ContentCard";
import Pagination from "@/components/Pagination";
import pastriesMain from "@/assets/pastries-main.jpg";
import fruitSalad from "@/assets/fruit-salad.jpg";
import breadAssortment from "@/assets/bread-assortment.jpg";

const Blog = () => {
  const blogPosts = [
    {
      image: pastriesMain,
      title: "Blog Entry Title 1",
      description: "Discover the art of perfect pastry making in our latest culinary journey. Our head pastry chef shares secrets passed down through generations, revealing the techniques that make our creations truly exceptional. From selecting the finest butter to achieving the perfect lamination, every detail matters in creating pastries that melt in your mouth. Learn how temperature control, patience, and precision combine to produce golden, flaky layers that have become our signature. Whether you're a home baker or aspiring professional, these insights will transform your approach to pastry making.",
      thumbnails: [pastriesMain, pastriesMain, pastriesMain]
    },
    {
      image: fruitSalad,
      title: "Blog Entry Title 2",
      description: "The changing seasons bring new opportunities to explore fresh flavors and vibrant ingredients. In this post, we celebrate the bounty of nature with our seasonal fruit guide. Learn which fruits are at their peak during different times of the year and how to incorporate them into your daily meals. Our nutritionists share tips on maximizing the health benefits of fresh produce while our chefs demonstrate creative presentation techniques. From summer berries to winter citrus, discover how seasonal eating can transform both your health and your palate.",
      thumbnails: [fruitSalad, fruitSalad, fruitSalad]
    },
    {
      image: breadAssortment,
      title: "Blog Entry Title 3",
      description: "There's something magical about the aroma of freshly baked bread filling your kitchen. In this comprehensive guide, we explore the ancient craft of bread making, from simple rustic loaves to complex artisan creations. Understanding the science behind fermentation, gluten development, and crust formation will elevate your baking to new heights. We cover essential equipment, troubleshooting common problems, and share recipes that range from beginner-friendly to advanced. Join us as we knead, proof, and bake our way to bread perfection.",
      thumbnails: [breadAssortment, breadAssortment, breadAssortment]
    }
  ];

  return (
    <Layout>
      <section className="py-4">
        {blogPosts.map((post, index) => (
          <ContentCard key={index} {...post} />
        ))}
      </section>
      <Pagination />
    </Layout>
  );
};

export default Blog;
