import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Main Content */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Video/Image Section */}
            <div className="relative">
              <div className="aspect-[4/3] bg-black rounded-lg overflow-hidden">
                <video
                  className="w-full h-full object-cover"
                  controls
                  poster="https://ext.same-assets.com/1849881176/1474116631.jpeg"
                >
                  <source src="https://ext.same-assets.com/1849881176/4223394570.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* Donation Information */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Make A Donation
              </h1>

              <p className="text-gray-700 leading-relaxed mb-6">
                Your generous contribution helps support the mission of Ascend Education Foundation
                in providing quality education and empowering young minds for a brighter future. Every
                donation makes a difference in transforming lives and creating opportunities for those
                in need.
              </p>

              <p className="text-gray-700 mb-4">
                To make a donation, please use the following details:
              </p>

              <div className="bg-gray-50 p-6 rounded-lg mb-6 border">
                <div className="space-y-3">
                  <div>
                    <span className="font-semibold">Bank Name:</span> Ecobank
                  </div>
                  <div>
                    <span className="font-semibold">Account Number:</span> 117 003 9819
                  </div>
                  <div>
                    <span className="font-semibold">Account Name:</span> Ascend Education Foundation
                  </div>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-8">
                We sincerely thank you for your support and commitment to fostering education and
                empowering the next generation. Together, we can create lasting change.
              </p>

              <Button variant="outline" className="rounded-full px-8 border-2 border-gray-900 hover:bg-gray-900 hover:text-white">
                Get Involved
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">ASCEND<br />Foundation</h3>
              <ul className="space-y-3">
                <li><Link href="/" className="hover:text-orange-600">HOME</Link></li>
                <li><Link href="/#about" className="hover:text-orange-600">ABOUT US</Link></li>
                <li><Link href="/#services" className="hover:text-orange-600">WHAT WE DO</Link></li>
                <li><Link href="/projects" className="hover:text-orange-600">PROJECTS</Link></li>
                <li><Link href="#events" className="hover:text-orange-600">EVENTS</Link></li>
                <li><Link href="#contact" className="hover:text-orange-600">CONTACT US</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">HEAD OFFICE</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                1st Floor, 110 Bamgbose Street,<br />
                Lagos Island, Lagos
              </p>
              <p className="text-sm text-gray-600 mt-4">
                +234 802 850 4811<br />
                educationreformfoundation@gmail.com
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">SOCIALS</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-orange-600">Youtube</Link></li>
                <li><Link href="#" className="hover:text-orange-600">Instagram</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">INQUIRIES</h4>
              <p className="text-sm text-gray-600 mb-4">Looking to change a life?</p>
              <Link href="/donate">
                <Button className="bg-orange-600 hover:bg-orange-700 rounded-full mb-6 w-full">
                  GET INVOLVED <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/donate" className="text-sm hover:text-orange-600 block">
                Support our Mission
              </Link>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t text-sm text-gray-600">
            <Link href="/privacy" className="hover:text-orange-600 mb-4 md:mb-0">Privacy Policy</Link>
            <Link href="#" className="hover:text-orange-600 mb-4 md:mb-0">Back to Top</Link>
            <p>© 2024 by Ascend.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
