import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Services", path: "/services" },
  ];

  return (
    <header className="py-6">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="text-4xl font-heading text-foreground tracking-tight">
          <span className="text-muted-foreground">X</span>ayona
        </Link>
        <nav className="flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body text-sm transition-colors ${
                location.pathname === link.path
                  ? "link-nav-active"
                  : "link-nav"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
