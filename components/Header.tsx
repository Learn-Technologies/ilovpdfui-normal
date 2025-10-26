"use client";

import { useState } from 'react';
import { Menu, X, ChevronDown, User, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-red-600">iLove</div>
              <div className="text-2xl font-bold text-gray-800">PDF</div>
            </div>

            <nav className="hidden lg:flex items-center gap-6">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
                  PDF Tools <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem>Merge PDF</DropdownMenuItem>
                  <DropdownMenuItem>Split PDF</DropdownMenuItem>
                  <DropdownMenuItem>Compress PDF</DropdownMenuItem>
                  <DropdownMenuItem>PDF to Word</DropdownMenuItem>
                  <DropdownMenuItem>Word to PDF</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
                  Products <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem>Desktop</DropdownMenuItem>
                  <DropdownMenuItem>Mobile</DropdownMenuItem>
                  <DropdownMenuItem>API Developer</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <a href="#" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
                Pricing
              </a>
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                <Globe className="h-4 w-4" />
                English
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>Spanish</DropdownMenuItem>
                <DropdownMenuItem>French</DropdownMenuItem>
                <DropdownMenuItem>German</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="sm" className="gap-2">
              <User className="h-4 w-4" />
              Login
            </Button>
            <Button size="sm" className="bg-red-600 hover:bg-red-700">
              Sign up
            </Button>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-sm font-medium text-gray-700">PDF Tools</a>
              <a href="#" className="text-sm font-medium text-gray-700">Products</a>
              <a href="#" className="text-sm font-medium text-gray-700">Pricing</a>
              <Button variant="outline" size="sm" className="justify-start gap-2">
                <User className="h-4 w-4" />
                Login
              </Button>
              <Button size="sm" className="bg-red-600 hover:bg-red-700">
                Sign up
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
