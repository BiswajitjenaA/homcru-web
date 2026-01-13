export default function SocialIcon({ children, href = "#" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center
                 rounded-full border border-gray-300
                 text-gray-700 hover:bg-gray-100
                 transition cursor-pointer"
    >
      {children}
    </a>
  );
}
