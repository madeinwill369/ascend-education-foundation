import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";

const projects = [
  {
    title: "CALL FOR VOLUNTEERS",
    image: "https://ext.same-assets.com/1849881176/56697575.jpeg",
    date: "Jan 17",
    readTime: "0 min read",
    views: "11 views",
    comments: "0 comments"
  },
  {
    title: "AEF Skills Acquisition Program with Livingstones",
    image: "https://ext.same-assets.com/1849881176/3636181361.jpeg",
    date: "Jan 15",
    readTime: "1 min read",
    views: "11 views",
    comments: "0 comments",
    description: "In partnership with the Livingstones Initiative, we organise free literacy classes for children and teenagers from low-income families in..."
  },
  {
    title: "The Sunday School Literacy Program",
    image: "https://ext.same-assets.com/1849881176/3118821040.jpeg",
    date: "Jan 15",
    readTime: "2 min read",
    views: "10 views",
    comments: "0 comments",
    description: "This presentation of the Sunday School Support Initiative (SSSI) effectively highlights the urgent need to combat illiteracy while..."
  },
  {
    title: "AEF Global Fundraising Walk",
    image: "https://ext.same-assets.com/1849881176/937163675.jpeg",
    date: "Jan 14",
    readTime: "3 min read",
    views: "27 views",
    comments: "0 comments",
    description: "On April 23, 2023, we witnessed a powerful display of unity, passion, and community spirit as our Global Fundraising Walk took place..."
  },
  {
    title: "Unlocking Potential - AEF & Apapa Literacy Program: The Impact of the Apapa Literacy Program on Community Development",
    image: "https://ext.same-assets.com/1849881176/763220268.jpeg",
    date: "Jan 14",
    readTime: "2 min read",
    views: "22 views",
    comments: "0 comments",
    description: "The Apapa Literacy program is a literacy program organised in partnership with Sacred Heart Catholic Church, Apapa. Our audience for this..."
  },
  {
    title: "Train the Trainers Program - \"Empowering Educators: The Impact of the Train the Trainers Initiative\"",
    image: "https://ext.same-assets.com/1849881176/2651721848.jpeg",
    date: "Nov 15, 2024",
    readTime: "1 min read",
    views: "29 views",
    comments: "0 comments",
    description: "Ascend Education Foundation regularly organises Teacher Training Programs for schools, foundations, and educational institutions...."
  },
  {
    title: "The Street Boys Initiative",
    image: "https://ext.same-assets.com/1849881176/2876769337.jpeg",
    date: "Nov 15, 2024",
    readTime: "1 min read",
    views: "12 views",
    comments: "0 comments",
    description: "Ascend Education Foundation believe in the Nigerian Youth (Children, Teenagers, Young Adults) and are determined that all children..."
  },
  {
    title: "In Partnership with IWS on the Literacy Program",
    image: "https://ext.same-assets.com/1849881176/1889536930.jpeg",
    date: "Nov 15, 2024",
    readTime: "1 min read",
    views: "6 views",
    comments: "0 comments",
    description: "The International Women Society Skills Acquisition Centre is a remarkable initiative aimed at empowering marginalized children and young..."
  },
  {
    title: "Summer School Literacy Program with Bamgrayor School. \"Empowering Students: The Impact of AEF Summer School Initiative with Bamgrayor School\"",
    image: "https://ext.same-assets.com/1849881176/1243335320.jpeg",
    date: "Nov 15, 2024",
    readTime: "1 min read",
    views: "4 views",
    comments: "0 comments",
    description: "In partnership with Bamgrayor School, Costain, we launched the Bamgrayor Summer School Program, a comprehensive three-week initiative..."
  },
  {
    title: "Summer School Literacy Program with LISSEC School",
    image: "https://ext.same-assets.com/1849881176/2796781776.jpeg",
    date: "Nov 15, 2024",
    readTime: "1 min read",
    views: "33 views",
    comments: "0 comments",
    description: "Let It Shine Secondary School (LISSEC) is a tuition-free secondary school located in the Yaba Mainland area, dedicated to providing..."
  }
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-white">
        <div className="container mx-auto px-6">
          <p className="text-sm font-semibold text-gray-600 mb-4">OUR PROJECTS</p>
          <h1 className="text-4xl lg:text-6xl font-bold max-w-3xl">
            We Build Projects<br />That Impact Minds
          </h1>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition cursor-pointer group">
                <div className="relative h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-3 line-clamp-2 min-h-[56px]">
                    {project.title}
                  </h3>

                  {project.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                  )}

                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <div className="w-6 h-6 rounded-full bg-gray-300" />
                    <span className="font-medium">Ascend Education Foundation</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{project.date}</span>
                    <span>•</span>
                    <span>{project.readTime}</span>
                    <span>•</span>
                    <span>{project.views}</span>
                    <span>•</span>
                    <span>{project.comments}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-12 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">ASCEND<br />Foundation</h3>
              <ul className="space-y-3">
                <li><Link href="/" className="hover:text-orange-600">HOME</Link></li>
                <li><Link href="/#about" className="hover:text-orange-600">ABOUT US</Link></li>
                <li><Link href="/#services" className="hover:text-orange-600">WHAT WE DO</Link></li>
                <li><Link href="/projects" className="text-orange-600">PROJECTS</Link></li>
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
