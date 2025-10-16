export default function Footer() {
  return (
    <footer
      className="fixed bottom-0 left-0 right-0 h-14 flex items-center justify-center 
      bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 
      text-sm text-gray-600 dark:text-gray-400 shadow-inner 
      transition-colors duration-300"
      style={{ minHeight: "3.5rem" }}
    >
      <p style={{ minHeight: "1.25rem" }}>
        Built with ❤️ — Accessible, responsive, and production-ready.
      </p>
    </footer>
  );
}
