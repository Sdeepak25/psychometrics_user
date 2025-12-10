import PublicLayout from "@/components/layout/PublicLayout";
import { Link } from "react-router-dom";

const sitemapData = [
  {
    title: "Main",
    links: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Help Center", href: "/help" },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "Log In", href: "/login" },
      { name: "Sign Up", href: "/signup" },
      { name: "Forgot Password", href: "/forgot-password" },
    ],
  },
  {
    title: "Insights",
    links: [
      { name: "Dashboard", href: "/insights/dashboard" },
      { name: "Analytics", href: "/insights/analytics" },
      { name: "Profile", href: "/insights/profile" },
      { name: "Settings", href: "/insights/settings" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Terms of Service", href: "/terms-of-service" },
      { name: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

const Sitemap = () => {
  return (
    <PublicLayout>
      <div className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-4xl font-bold mb-4">Sitemap</h1>
            <p className="text-muted-foreground mb-12">
              A complete list of all pages available on ExamExpress.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {sitemapData.map((section) => (
                <div key={section.title}>
                  <h2 className="font-display font-semibold text-lg mb-4">{section.title}</h2>
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          to={link.href}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

export default Sitemap;
