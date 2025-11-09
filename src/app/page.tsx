import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, GraduationCap, Users, Target, Building2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[600px] lg:h-[700px] mt-20 bg-gray-900">
        <div className="absolute inset-0">
          <Image
            src="https://ext.same-assets.com/1849881176/3653653754.jpeg"
            alt="Empowering education"
            fill
            className="object-cover opacity-60"
            priority
          />
        </div>
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center text-white">
          <h1 className="text-5xl lg:text-7xl font-bold max-w-4xl leading-tight mb-6">
            Empowering Minds,<br />Transforming Futures
          </h1>
          <p className="text-xl lg:text-2xl mb-8 max-w-xl">
            Providing Accessible Education for All
          </p>
          <div>
            <Button variant="outline" className="bg-white text-gray-900 hover:bg-gray-100 rounded-full px-8">
              Get Involved <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-4">ABOUT OUR FOUNDATION</p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Creating Pathways to Knowledge and Growth
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                At Ascend Education Foundation, education is more than a necessity—it's the foundation
                for personal and societal transformation. We are dedicated to ensuring that every child
                and adult from disadvantaged communities gains access to quality education that truly
                changes lives. We go beyond traditional literacy. We teach practical skills that empower
                individuals to break the cycle of poverty and rise into self-reliance.
              </p>
              <Button variant="outline" className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8">
                READ MORE <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="relative h-[500px]">
              <Image
                src="https://ext.same-assets.com/1849881176/199487016.jpeg"
                alt="Student learning"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50 border-t">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="border-r-0 md:border-r border-gray-300">
              <h3 className="text-5xl font-bold mb-2">59%</h3>
              <p className="text-gray-600">Primary School<br />Completion Rate</p>
            </div>
            <div className="border-r-0 md:border-r border-gray-300">
              <h3 className="text-5xl font-bold mb-2">42%</h3>
              <p className="text-gray-600">Secondary School<br />Completion Rate</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">5</h3>
              <p className="text-gray-600">Expected Years of<br />Schooling</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">FEATURED PROJECTS</p>
              <h2 className="text-4xl font-bold">We Build Projects That Last</h2>
            </div>
            <Link href="/projects">
              <Button variant="outline" className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8">
                ALL PROJECTS <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "CALL FOR VOLUNTEERS",
                image: "https://ext.same-assets.com/1849881176/56697575.jpeg",
                date: "Jan 17",
                views: "11"
              },
              {
                title: "AEF Skills Acquisition Program with Livingstones",
                image: "https://ext.same-assets.com/1849881176/3636181361.jpeg",
                date: "Jan 15",
                views: "11"
              },
              {
                title: "The Sunday School Literacy Program",
                image: "https://ext.same-assets.com/1849881176/3118821040.jpeg",
                date: "Jan 15",
                views: "10"
              },
              {
                title: "AEF Global Fundraising Walk",
                image: "https://ext.same-assets.com/1849881176/937163675.jpeg",
                date: "Jan 14",
                views: "27"
              },
              {
                title: "Unlocking Potential - AEF & Apapa Literacy Program",
                image: "https://ext.same-assets.com/1849881176/763220268.jpeg",
                date: "Jan 14",
                views: "22"
              },
              {
                title: "Train the Trainers Program",
                image: "https://ext.same-assets.com/1849881176/2651721848.jpeg",
                date: "Nov 15",
                views: "29"
              }
            ].map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition cursor-pointer">
                <div className="relative h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">{project.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{project.date}</span>
                    <span>{project.views} views</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <p className="text-sm font-semibold text-gray-600 mb-2">OUR SERVICES</p>
            <div className="flex justify-between items-center">
              <h2 className="text-4xl font-bold">Tailoring Education to Foster Growth</h2>
              <Button variant="outline" className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8">
                ALL SERVICES <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-8 hover:shadow-lg transition">
              <Building2 className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold mb-4">EDUCATIONAL PROGRAMMES</h3>
              <p className="text-gray-700 leading-relaxed">
                We develop and implement customized educational programs that cater to the unique
                challenges faced by underserved communities ensuring our programs are relevant,
                impactful, and sustainable.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition">
              <Users className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold mb-4">COMMUNITY ENGAGEMENT</h3>
              <p className="text-gray-700 leading-relaxed">
                Our work is rooted in the communities we serve. Programs from the Street Boys Initiative
                and Apapa Literacy Project are tailored precisely, providing children and adults with the
                skills and confidence.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition">
              <Target className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold mb-4">PARTNERSHIPS FOR GREATER IMPACT</h3>
              <p className="text-gray-700 leading-relaxed">
                Ascend actively partners with schools, NGOs, and local organizations to amplify the reach
                and effectiveness of our programs. By collaborating with like-minded entities, we are able
                to scale our impact and drive systemic change in education across Nigeria.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition">
              <GraduationCap className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold mb-4">EMPOWERING EDUCATORS</h3>
              <p className="text-gray-700 leading-relaxed">
                Teachers are the cornerstone of any education system. That's why we offer comprehensive
                training and support for educators, equipping them with innovative tools and teaching
                methods that enhance learning outcomes. Our programs ensure that educators are empowered
                to inspire.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-4">SUCCESS STORIES</p>
              <h2 className="text-3xl font-bold mb-8">The Street Boys Initiative</h2>

              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-sm text-gray-600">Year Started:</p>
                  <p className="font-semibold">2023</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Client:</p>
                  <p className="font-semibold">For The People</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Market:</p>
                  <p className="font-semibold">Aspiring Students</p>
                </div>
              </div>
            </div>

            <div className="relative h-[500px]">
              <Image
                src="https://ext.same-assets.com/1849881176/967088319.jpeg"
                alt="Success story"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-gray-900 text-white text-center">
        <div className="container mx-auto px-6">
          <p className="text-sm font-semibold mb-4">OUR MISSION</p>
          <h2 className="text-4xl lg:text-5xl font-bold max-w-3xl mx-auto">
            We Believe That Every Mind Deserves A Future
          </h2>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg italic mb-12">A few words from the Team</p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="relative h-80">
              <Image
                src="https://ext.same-assets.com/1849881176/382138228.jpeg"
                alt="Team member"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="relative h-80">
              <Image
                src="https://ext.same-assets.com/1849881176/3729709595.jpeg"
                alt="Team member"
                fill
                className="object-cover rounded-lg"
              />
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
                <li><Link href="/" className="text-orange-600 hover:underline">HOME</Link></li>
                <li><Link href="#about" className="hover:text-orange-600">ABOUT US</Link></li>
                <li><Link href="#services" className="hover:text-orange-600">WHAT WE DO</Link></li>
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
