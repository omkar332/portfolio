import React, { useState } from 'react';
import { Download, Mail, Phone, MapPin, Briefcase, Calendar, Award, ChevronRight } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';

export default function App() {
  const [activeSection, setActiveSection] = useState('experience');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const experiences = [
    {
      role: "Sales Operation",
      organization: "JIOSTAR",
      duration: "2026 - Present",
      highlights: [
        "Coordinated post-sales execution for T20 World Cup campaigns Liaised with agencies for creatives/videos as per broadcast formats",
        "Managed deal approvals, sales grids, payment terms, and booking processes Performed QC coordination and campaign entries in the Yukta system"
      ]
    },
    {
      role: "Social Media Manager",
      organization: "UP Kabaddi League",
      duration: "DEC 2025 - JAN 2026",
      highlights: [
        "Managing JD Noida Ninjas' official Instagram account, overseeing matchday and non-matchday content including reels, static posts, stories, captions, and live updates throughout the league",
        "Planning and executing matchday communication such as player arrivals,starting line-ups, key raids and tackles, halftime updates, and full-time results"
      ]
    },
    {
      role: "Social Media Executive & Digital Reporter",
      organization: "Super League Kerala",
      duration: "SEPT 2025 - DEC 2025",
      highlights: [
        "Managed Super League Kerala's official Instagram, YouTube, Facebook, and Twitter accounts, handling match updates, reels, highlights, captions, and real-time digital reporting",
        "Coordinated with editors, designers, and on-ground media teams to deliver timely, accurate, and engaging content while ensuring complete Quality Check across all posts and match communications"
      ]
    },
    {
      role: "Logistic Manager",
      organization: "ATP 100 Men Tennis Series",
      duration: "FEB 2025",
      highlights: [
        "Managed end-to-end logistics for players, coaches, and management including airport pickups, hotel check-ins, training schedules, on-court timings, and match-day movements, ensuring seamless coordination throughout the tournament",
        "Oversaw transportation planning, daily routing, and final departure logistics, guarantee timely arrivals and smooth movement for all stakeholders during and after the event"
      ]
    },
    {
      role: "Logistic Coordinator",
      organization: "WTA 125 Women Tennis Series",
      duration: "JAN 2025 - FEB 2025",
      highlights: [
        "Coordinated travel, accommodation, practice courts, physio schedules, and match-day logistics for players, coaches, and officials, maintaining clear communication across teams",
        "Managed on-ground operations including transport alignment, venue movement, and last-minute schedule adjustments, ensuring efficient execution under tight timelines"
      ]
    },
    {
      role: "Team Manager",
      organization: "Tennis Premier League",
      duration: "DEC 2024",
      highlights: [
        "As a Team manager I was responsible for overseeing team operation: Ensuring smooth coordination between players , coaches, and the league managementand supporting the team throughout the season"
      ]
    },
    {
      role: "Training and Development Intern",
      organization: "India on Track",
      duration: "AUG 2024 - OCT 2024",
      highlights: [
        "Contributed in training and development for NBA basketball In-school & Afterschool program. Designed and implemented training modules and do researched, technique at enhancing student engagement and academic performance."
      ]
    },
    {
      role: "Video Editing - Part Time",
      organization: "Livewires Media Institute",
      duration: "JAN 2024 - JUL 2024",
      highlights: [
        "Edited and polished raw footage into professional video outputs using Adobe Premiere Pro & Capcut for Reels"
      ]
    },
    {
      role: "Accountant - Internship",
      organization: "Mhada Society",
      duration: "FEB 2023 - FEB 2024",
      highlights: [
        "Collected maintenance fees and tracked Mhada society income and expenses using accounting software ensuring accurate financial records."
      ]
    }
  ];

  const projects = [
    {
      title: "Tennis Premier League",
      role: "Team Manager"
    },
    {
      title: "UP Kabaddi League - JD Noida Ninjas",
      role: "Social Media Manager"
    },
    {
      title: "Super League Kerala",
      role: "Social Media Executive & Digital Reporter"
    }
  ];

  const education = [
    {
      degree: "Post Graduation in Sports Management",
      institution: "Sports Management Institute",
      year: "2024 - 2026",
    },
    {
      degree: "Bachelor of Management Studies",
      institution: "Sasmira institute of management studies-University of Mumbai",
      year: "2021 - 2024",
    },
    {
      degree: "Commerce",
      institution: "Bhartiya Vidya Bhavans-Higher Secondary Education",
      year: "2020 - 2021",
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-['Poppins'] font-bold text-xl text-gray-900">
              Shreyash Dhawale
            </div>
            <div className="hidden md:flex items-center gap-8">
              {['experience', 'projects', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="font-['Inter'] text-sm capitalize text-gray-700 hover:text-blue-900 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center">
            <h1 className="font-['Poppins'] text-6xl md:text-7xl mb-4">
              SHREYASH DHAWALE
            </h1>
            <p className="font-['Poppins'] text-2xl md:text-3xl mb-6 text-blue-100">
              Sport Management Professional
            </p>
            <p className="font-['Inter'] text-lg mb-8 text-gray-200 leading-relaxed max-w-4xl">
              Passionate about sports and gaming from a young age, I began actively engaging in sports and online gaming during my early teens. Played district level Cricket helped build a strong sporting foundation, while online game like Bgmi, Sea of theives, Ets play at free time. With a Bachelor's degree in Management Studies (Finance) and a Post Graduation in Sports Management from Global Institute of Sports Business. I am seeking opportunities to apply my skills and contribute to innovative projects in the sports industry.
            </p>
            <div className="flex gap-4">
              <Button 
                size="lg" 
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-base font-['Inter']"
                onClick={() => alert('CV Download functionality would be implemented here')}
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 px-8 py-6 text-base font-['Inter']"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-['Poppins'] text-4xl mb-12 text-gray-900">Professional Experience</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-blue-200"></div>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-12 md:pl-24">
                  {/* Timeline dot */}
                  <div className="absolute left-[-6px] md:left-[26px] top-6 w-4 h-4 rounded-full bg-blue-900 border-4 border-white shadow"></div>
                  
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="mb-3">
                        <h3 className="font-['Poppins'] text-xl text-gray-900 mb-1">
                          {exp.role}
                        </h3>
                        <p className="font-['Inter'] text-blue-900 font-medium mb-1">
                          {exp.organization}
                        </p>
                      </div>
                      <ul className="space-y-2 mb-3">
                        {exp.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 font-['Inter'] text-gray-700">
                            <ChevronRight className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                      <span className="flex items-center gap-1 text-sm text-gray-600 font-['Inter'] bg-gray-100 px-3 py-1 rounded-full w-fit">
                        <Calendar className="h-4 w-4" />
                        {exp.duration}
                      </span>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-['Poppins'] text-4xl mb-12 text-gray-900">Key Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-t-4 border-t-blue-900">
                <CardContent className="p-8">
                  <div className="mb-4">
                    <Briefcase className="h-10 w-10 text-blue-900 mb-4" />
                  </div>
                  <h3 className="font-['Poppins'] text-2xl mb-3 text-gray-900">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-green-600 font-['Inter'] font-medium">
                    <Award className="h-5 w-5" />
                    <span>{project.role}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-['Poppins'] text-4xl mb-12 text-gray-900">Education</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {education.map((edu, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-['Poppins'] text-xl mb-2 text-gray-900">
                    {edu.degree}
                  </h3>
                  <p className="font-['Inter'] text-blue-900 font-medium mb-2">
                    {edu.institution}
                  </p>
                  <p className="font-['Inter'] text-sm text-gray-600">
                    {edu.year}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-['Poppins'] text-4xl mb-12">Get In Touch</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-['Poppins'] text-xl mb-2">Phone</h3>
                <p className="font-['Inter'] text-blue-100">+91 9769478921</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-['Poppins'] text-xl mb-2">Email</h3>
                <p className="font-['Inter'] text-blue-100">shreyashdhawale035@gmail.com</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-['Poppins'] text-xl mb-2">Location</h3>
                <p className="font-['Inter'] text-blue-100">Worli Mumbai</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-green-950 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-['Inter'] text-gray-300">
            © 2026 Shreyash Dhawale. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
