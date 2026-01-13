import { useEffect, useState } from "react";
import Container from "../common/Container";
import Button from "../common/Button";

const navItems = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Become a Professional", id: "professionals" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  // Scroll to section
  const handleScroll = (id) => {
    setOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Detect active section on scroll
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 120; 

      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;

        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white ">
      <Container>
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div
            className="text-2xl font-bold text-blue-600 cursor-pointer"
            onClick={() => handleScroll("about")}
          >
            Homcru
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleScroll(item.id)}
                  className={`relative font-medium transition
                    ${
                      isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`}
                >
                  {item.label}

                  {/* Active underline */}
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
                  )}
                </button>
              );
            })}

            <Button>
              Download App
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <Container className="py-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleScroll(item.id)}
                    className={`text-left font-medium transition
                      ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-700"
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <Button className="w-full">
                Download App
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
