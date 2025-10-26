"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ToolCard from '@/components/ToolCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  Scissors,
  Minimize2,
  FileType,
  RotateCw,
  SplitSquareHorizontal,
  Layers,
  Edit3,
  Lock,
  Unlock,
  FileSignature,
  Droplets,
  FileImage,
  FileSpreadsheet,
  FileCheck,
  Printer,
  ListOrdered,
  Shield,
  Smartphone,
  Monitor,
  Zap,
  Users,
  CheckCircle2,
  Crown
} from 'lucide-react';

export default function Home() {
  const organizeTools = [
    {
      icon: Layers,
      title: 'Merge PDF',
      description: 'Combine PDFs in the order you want with the easiest PDF merger available',
      color: 'bg-red-500',
    },
    {
      icon: Scissors,
      title: 'Split PDF',
      description: 'Separate one page or a whole set for easy conversion into independent PDF files',
      color: 'bg-orange-500',
    },
    {
      icon: Minimize2,
      title: 'Compress PDF',
      description: 'Reduce file size while optimizing for maximal PDF quality',
      color: 'bg-blue-500',
    },
    {
      icon: RotateCw,
      title: 'Rotate PDF',
      description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once',
      color: 'bg-green-500',
    },
  ];

  const convertTools = [
    {
      icon: FileType,
      title: 'PDF to Word',
      description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents',
      color: 'bg-blue-600',
    },
    {
      icon: FileText,
      title: 'Word to PDF',
      description: 'Make DOC and DOCX files easy to read by converting them to PDF',
      color: 'bg-indigo-500',
    },
    {
      icon: FileImage,
      title: 'PDF to JPG',
      description: 'Convert each PDF page into a JPG or extract all images contained in a PDF',
      color: 'bg-pink-500',
    },
    {
      icon: FileSpreadsheet,
      title: 'Excel to PDF',
      description: 'Make EXCEL spreadsheets easy to read by converting them to PDF',
      color: 'bg-green-600',
    },
  ];

  const editTools = [
    {
      icon: Edit3,
      title: 'Edit PDF',
      description: 'Add text, images, shapes or freehand annotations to a PDF document',
      color: 'bg-purple-500',
    },
    {
      icon: Droplets,
      title: 'Watermark',
      description: 'Stamp an image or text over your PDF in seconds. Choose the typography, transparency and position',
      color: 'bg-cyan-500',
    },
    {
      icon: FileSignature,
      title: 'Sign PDF',
      description: 'Sign yourself or request electronic signatures from others',
      color: 'bg-yellow-600',
    },
    {
      icon: ListOrdered,
      title: 'Page Numbers',
      description: 'Add page numbers into PDFs with ease. Choose your positions, dimensions, typography',
      color: 'bg-teal-500',
    },
  ];

  const securityTools = [
    {
      icon: Lock,
      title: 'Protect PDF',
      description: 'Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access',
      color: 'bg-red-600',
    },
    {
      icon: Unlock,
      title: 'Unlock PDF',
      description: 'Remove PDF password security, giving you the freedom to use your PDFs as you want',
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        <section className="py-16 md:py-24 bg-gradient-to-b from-red-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Every tool you need to work with PDFs in one place
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                Every tool you need to use PDFs, at your fingertips. All are{' '}
                <span className="text-red-600 font-semibold">100% FREE</span> and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-lg px-8">
                  Get Premium
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Try Desktop App
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Organize PDF</h2>
              <p className="text-gray-600">Arrange pages in any way you want</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {organizeTools.map((tool) => (
                <ToolCard key={tool.title} {...tool} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Convert from PDF</h2>
              <p className="text-gray-600">Convert PDF files to various formats</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {convertTools.map((tool) => (
                <ToolCard key={tool.title} {...tool} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Edit PDF</h2>
              <p className="text-gray-600">Modify your PDF documents</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {editTools.map((tool) => (
                <ToolCard key={tool.title} {...tool} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">PDF Security</h2>
              <p className="text-gray-600">Protect and unlock your documents</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {securityTools.map((tool) => (
                <ToolCard key={tool.title} {...tool} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-red-600 to-red-700 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-start gap-3 mb-6">
                <Crown className="h-12 w-12 text-yellow-300 flex-shrink-0" />
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Get more done with Premium</h2>
                  <p className="text-xl text-red-100 mb-8">
                    Unlimited file sizes, batch processing, faster speeds, and no ads. Get all the features you need to work with PDFs efficiently.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Unlimited file size</h3>
                    <p className="text-red-100">Process files of any size without restrictions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Batch processing</h3>
                    <p className="text-red-100">Work with multiple files at the same time</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">No ads</h3>
                    <p className="text-red-100">Enjoy an ad-free experience</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 text-lg px-8">
                Get Premium Now
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Available for all devices</h2>
              <p className="text-xl text-gray-600">Use our tools on any platform</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center">
                <Monitor className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Desktop</h3>
                <p className="text-gray-600 mb-6">
                  Work offline with our desktop application. Available for Windows, Mac, and Linux.
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Download for Desktop
                </Button>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center">
                <Smartphone className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Mobile</h3>
                <p className="text-gray-600 mb-6">
                  Manage your PDFs on the go with our mobile apps for iOS and Android.
                </p>
                <Button className="bg-green-600 hover:bg-green-700">
                  Get Mobile App
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Shield className="h-16 w-16 text-green-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by millions worldwide</h2>
              <p className="text-xl text-gray-300 mb-8">
                We take security seriously. All files are processed with the highest level of encryption and automatically deleted after processing.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-green-400 mb-2">256-bit</div>
                  <div className="text-gray-400">SSL Encryption</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-green-400 mb-2">100M+</div>
                  <div className="text-gray-400">Users</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-green-400 mb-2">1B+</div>
                  <div className="text-gray-400">Files Processed</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
                  <div className="text-gray-400">Support</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
