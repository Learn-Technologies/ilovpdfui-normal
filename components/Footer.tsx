import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    products: [
      'Desktop',
      'Mobile',
      'iLovePDF API',
      'Wordpress Plugin',
    ],
    solutions: [
      'Business',
      'Education',
      'Developers',
    ],
    company: [
      'About iLovePDF',
      'Blog',
      'Press Room',
      'Legal & Privacy',
      'Contact',
    ],
    tools: [
      'Merge PDF',
      'Split PDF',
      'Compress PDF',
      'PDF Converter',
      'PDF Reader',
      'Number Pages',
      'Watermark PDF',
      'Sign PDF',
      'Edit PDF',
      'Unlock PDF',
    ],
  };

  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Solutions</h4>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2">
            <h4 className="font-semibold text-gray-900 mb-4">PDF Tools</h4>
            <ul className="grid grid-cols-2 gap-2">
              {footerLinks.tools.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="text-xl font-bold text-red-600">iLove</div>
              <div className="text-xl font-bold text-gray-800">PDF</div>
            </div>

            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>

            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} iLovePDF. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
