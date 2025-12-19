import { Link } from "react-router-dom";
import { Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-6 mt-12 border-t border-border">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <nav className="flex gap-4 text-sm">
          <Link to="/" className="link-primary">Home</Link>
          <Link to="/about" className="link-primary">About</Link>
          <Link to="/blog" className="link-primary">Blog</Link>
          <Link to="/services" className="link-primary">Gallery</Link>
        </nav>
        <p className="text-muted-foreground text-sm">
          © Copyright © 2024. Company name all rights reserved
        </p>
        <div className="flex gap-3">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
