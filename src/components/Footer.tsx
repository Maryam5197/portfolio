export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="container mx-auto px-4 py-6 text-center">
        
        <p className="text-sm">
          © {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>

        <div className="flex justify-center gap-6 mt-4 text-sm">
          <a
            href="https://github.com/Maryam5197"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            GitHub
          </a>
          <a
            href="https://facebook.Maryam Mumtaz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            Facebook
          </a>
          <a
            href="https://www.whatsapp.com/business/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            WhatsApp
          </a>
        </div>

      </div>
    </footer>
  );
}
