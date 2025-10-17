import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, Code, ExternalLink, Award, BookOpen, Heart, GraduationCap, Briefcase, Phone } from 'lucide-react';

export default function Portfolio() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const projects = [
    {
      title: "AI Medical Chatbot",
      description: "AI-powered medical assistant chatbot that provides health information and preliminary diagnosis using natural language processing.",
      technologies: ["Python", "NLP", "AI", "Flask"],
      github: "#",
      demo: "#"
    },
    {
      title: "E-Commerce Website",
      description: "Full-featured online shopping platform with user authentication, product catalog, shopping cart, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "JavaScript"],
      github: "#",
      demo: "#"
    },
    {
      title: "Task Management System",
      description: "Collaborative project management application with task tracking, team collaboration features, and real-time updates.",
      technologies: ["React", "JavaScript", "CSS", "Git"],
      github: "#",
      demo: "#"
    },
    {
      title: "4 Wheeler Car Moisture Sensor",
      description: "IoT-based moisture detection system for vehicles to monitor and alert about humidity levels in the car interior.",
      technologies: ["IoT", "Python", "Sensors", "Arduino"],
      github: "#",
      demo: "#"
    }
  ];

  const certifications = [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2024",
      icon: "☁️"
    },
    {
      title: "Cybersecurity Fundamentals",
      issuer: "Cisco Networking Academy",
      date: "2024",
      icon: "🔒"
    },
    {
      title: "Blockchain Technology",
      issuer: "Coursera",
      date: "2024",
      icon: "⛓️"
    },
    {
      title: "Full Stack with Django",
      issuer: "Udemy",
      date: "2023",
      icon: "🌐"
    }
  ];

  const education = [
    {
      degree: "Bachelor of Engineering in Computer Engineering",
      institution: "Pimpri Chinchwad University",
      location: "Pune, Maharashtra",
      year: "2022 - 2026",
      status: "Currently in 3rd Year",
      description: "Focusing on software development, artificial intelligence, and web technologies.",
      percentage: ""
    },
    {
      degree: "Higher Secondary Certificate (HSC) - Class 12th",
      institution: "DPS School",
      location: "Your City",
      year: "2021 - 2022",
      status: "Completed",
      description: "Science stream with Mathematics and Computer Science.",
      percentage: "70%"
    },
    {
      degree: "Secondary School Certificate (SSC) - Class 10th",
      institution: "DPS School",
      location: "Your City",
      year: "2020 - 2021",
      status: "Completed",
      description: "Completed secondary education with focus on Science and Mathematics.",
      percentage: "75%"
    }
  ];

  const hobbies = [
    {
      name: "Coding & Development",
      icon: "💻",
      description: "Building web applications and exploring new technologies"
    },
    {
      name: "Problem Solving",
      icon: "🧩",
      description: "Solving algorithmic challenges on HackerRank and LeetCode"
    },
    {
      name: "Open Source",
      icon: "🌐",
      description: "Contributing to open source projects on GitHub"
    },
    {
      name: "Learning",
      icon: "📚",
      description: "Continuously learning new programming languages and frameworks"
    },
    {
      name: "Tech Blogs",
      icon: "✍️",
      description: "Reading and writing about latest technology trends"
    },
    {
      name: "Hackathons",
      icon: "🏆",
      description: "Participating in coding competitions and hackathons"
    }
  ];

  const skills = ["HTML", "CSS", "JavaScript", "Java", "Python", "Git", "React"];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you ' + formData.name + '! Your message has been sent.');
    setFormData({ name: '', email: '', message: '' });
  };

  const NavigationTabs = () => (
    <div className="bg-slate-800/30 border-b border-purple-500/20 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => navigateTo('home')}
            className={`px-6 py-2 rounded-full font-medium transition ${
              currentPage === 'home'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'bg-slate-700/50 hover:bg-slate-700 text-gray-300'
            }`}
          >
            🏠 Home
          </button>
          <button
            onClick={() => navigateTo('education')}
            className={`px-6 py-2 rounded-full font-medium transition ${
              currentPage === 'education'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'bg-slate-700/50 hover:bg-slate-700 text-gray-300'
            }`}
          >
            🎓 Education
          </button>
          <button
            onClick={() => navigateTo('projects')}
            className={`px-6 py-2 rounded-full font-medium transition ${
              currentPage === 'projects'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'bg-slate-700/50 hover:bg-slate-700 text-gray-300'
            }`}
          >
            💼 Projects
          </button>
          <button
            onClick={() => navigateTo('certifications')}
            className={`px-6 py-2 rounded-full font-medium transition ${
              currentPage === 'certifications'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'bg-slate-700/50 hover:bg-slate-700 text-gray-300'
            }`}
          >
            🏆 Certifications
          </button>
          <button
            onClick={() => navigateTo('hobbies')}
            className={`px-6 py-2 rounded-full font-medium transition ${
              currentPage === 'hobbies'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'bg-slate-700/50 hover:bg-slate-700 text-gray-300'
            }`}
          >
            ❤️ Hobbies
          </button>
          <button
            onClick={() => navigateTo('contact')}
            className={`px-6 py-2 rounded-full font-medium transition ${
              currentPage === 'contact'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'bg-slate-700/50 hover:bg-slate-700 text-gray-300'
            }`}
          >
            📧 Contact
          </button>
        </div>
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="min-h-screen pt-20">
      <NavigationTabs />
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-400 to-pink-600 rounded-full flex items-center justify-center text-6xl">
              👨‍💻
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">
            Hi, I am <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Nitin Shrivastava</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-6">
            3rd Year Student at Pimpri Chinchwad University
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Web Developer | AI Enthusiast | Problem Solver
          </p>
          <div className="flex justify-center space-x-4 flex-wrap gap-2">
            <button onClick={() => navigateTo('contact')} className="bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-3 rounded-full font-semibold hover:opacity-90 transition">
              Get In Touch
            </button>
            <button onClick={() => navigateTo('projects')} className="border border-purple-500 px-8 py-3 rounded-full font-semibold hover:bg-purple-500/10 transition">
              View Projects
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Third-year Computer Engineering student at Pimpri Chinchwad University with a strong foundation in 
                web development and artificial intelligence. I love building innovative solutions that solve real-world 
                problems and exploring new technologies.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Quick Links</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <button onClick={() => navigateTo('education')} className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-8 hover:border-purple-500/50 transition transform hover:scale-105">
              <GraduationCap className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Education</h3>
              <p className="text-gray-400">Academic background and qualifications</p>
            </button>
            <button onClick={() => navigateTo('projects')} className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-8 hover:border-purple-500/50 transition transform hover:scale-105">
              <Briefcase className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Projects</h3>
              <p className="text-gray-400">Portfolio of my work and achievements</p>
            </button>
            <button onClick={() => navigateTo('certifications')} className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-8 hover:border-purple-500/50 transition transform hover:scale-105">
              <Award className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Certifications</h3>
              <p className="text-gray-400">Professional certifications and courses</p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const EducationPage = () => (
    <div className="min-h-screen pt-20">
      <NavigationTabs />
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <GraduationCap className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h1 className="text-5xl font-bold mb-4">Education</h1>
            <p className="text-gray-400 text-lg">My academic journey and qualifications</p>
          </div>

          <div className="space-y-8">
            {education.map((edu, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-8 hover:border-purple-500/50 transition">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2">{edu.degree}</h3>
                    <p className="text-purple-400 text-lg mb-2">{edu.institution}</p>
                    <p className="text-gray-400 mb-2">{edu.location}</p>
                    <p className="text-gray-300">{edu.description}</p>
                    {edu.percentage && (
                      <p className="text-green-400 font-semibold mt-3 text-lg">Score: {edu.percentage}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400">{edu.year}</p>
                    <span className="inline-block mt-2 px-4 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                      {edu.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Technical Skills</h2>
            <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-8">
              <div className="flex flex-wrap gap-3 justify-center">
                {skills.map((skill, idx) => (
                  <span key={idx} className="px-6 py-3 bg-purple-500/20 border border-purple-500/30 rounded-full text-lg">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const ProjectsPage = () => (
    <div className="min-h-screen pt-20">
      <NavigationTabs />
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Briefcase className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h1 className="text-5xl font-bold mb-4">Projects</h1>
            <p className="text-gray-400 text-lg">Innovative solutions and applications I have built</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-6 hover:border-purple-500/50 transition transform hover:scale-105">
                <div className="flex items-center mb-4">
                  <Code className="w-8 h-8 text-purple-400 mr-3" />
                  <h3 className="text-2xl font-semibold">{project.title}</h3>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a href={project.github} className="flex items-center text-purple-400 hover:text-purple-300 transition">
                    <Github className="w-5 h-5 mr-1" />
                    Code
                  </a>
                  <a href={project.demo} className="flex items-center text-purple-400 hover:text-purple-300 transition">
                    <ExternalLink className="w-5 h-5 mr-1" />
                    Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const CertificationsPage = () => (
    <div className="min-h-screen pt-20">
      <NavigationTabs />
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Award className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h1 className="text-5xl font-bold mb-4">Certifications</h1>
            <p className="text-gray-400 text-lg">Professional certifications and completed courses</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-8 hover:border-purple-500/50 transition transform hover:scale-105">
                <div className="flex items-start">
                  <div className="text-5xl mr-6">{cert.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2">{cert.title}</h3>
                    <p className="text-purple-400 text-lg mb-2">{cert.issuer}</p>
                    <p className="text-gray-400">{cert.date}</p>
                  </div>
                  <Award className="w-8 h-8 text-purple-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const HobbiesPage = () => (
    <div className="min-h-screen pt-20">
      <NavigationTabs />
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Heart className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h1 className="text-5xl font-bold mb-4">Hobbies & Interests</h1>
            <p className="text-gray-400 text-lg">What I love to do in my free time</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hobbies.map((hobby, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-6 hover:border-purple-500/50 transition transform hover:scale-105">
                <div className="text-5xl mb-4 text-center">{hobby.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-center">{hobby.name}</h3>
                <p className="text-gray-400 text-center">{hobby.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const ContactPage = () => (
    <div className="min-h-screen pt-20">
      <NavigationTabs />
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Mail className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h1 className="text-5xl font-bold mb-4">Get In Touch</h1>
            <p className="text-gray-400 text-lg">Feel free to reach out for collaborations or just a friendly chat</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-purple-400 mr-4" />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a href="mailto:raunakshrivastava2@gmail.com" className="text-white hover:text-purple-400 transition">
                      raunakshrivastava2@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Github className="w-6 h-6 text-purple-400 mr-4" />
                  <div>
                    <p className="text-gray-400 text-sm">GitHub</p>
                    <a href="https://github.com/RaunakDevHub" target="_blank" rel="noopener noreferrer" className="text-white hover:text-purple-400 transition">
                      github.com/RaunakDevHub
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Linkedin className="w-6 h-6 text-purple-400 mr-4" />
                  <div>
                    <p className="text-gray-400 text-sm">LinkedIn</p>
                    <a href="https://www.linkedin.com/in/nitin-shrivastava-85a1a4212/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-purple-400 transition">
                      linkedin.com/in/nitin-shrivastava
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Code className="w-6 h-6 text-purple-400 mr-4" />
                  <div>
                    <p className="text-gray-400 text-sm">HackerRank</p>
                    <a href="https://www.hackerrank.com/profile/raunakshrivasta2" target="_blank" rel="noopener noreferrer" className="text-white hover:text-purple-400 transition">
                      hackerrank.com/profile/raunakshrivasta2
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white">
      <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => navigateTo('home')} className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              Nitin Shrivastava
            </button>
            
            <div className="hidden md:flex space-x-8">
              <button onClick={() => navigateTo('home')} className={`hover:text-purple-400 transition ${currentPage === 'home' ? 'text-purple-400' : ''}`}>
                Home
              </button>
              <button onClick={() => navigateTo('education')} className={`hover:text-purple-400 transition ${currentPage === 'education' ? 'text-purple-400' : ''}`}>
                Education
              </button>
              <button onClick={() => navigateTo('projects')} className={`hover:text-purple-400 transition ${currentPage === 'projects' ? 'text-purple-400' : ''}`}>
                Projects
              </button>
              <button onClick={() => navigateTo('certifications')} className={`hover:text-purple-400 transition ${currentPage === 'certifications' ? 'text-purple-400' : ''}`}>
                Certifications
              </button>
              <button onClick={() => navigateTo('hobbies')} className={`hover:text-purple-400 transition ${currentPage === 'hobbies' ? 'text-purple-400' : ''}`}>
                Hobbies
              </button>
              <button onClick={() => navigateTo('contact')} className={`hover:text-purple-400 transition ${currentPage === 'contact' ? 'text-purple-400' : ''}`}>
                Contact
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-3">
                <button onClick={() => navigateTo('home')} className={`text-left hover:text-purple-400 transition ${currentPage === 'home' ? 'text-purple-400' : ''}`}>
                  Home
                </button>
                <button onClick={() => navigateTo('education')} className={`text-left hover:text-purple-400 transition ${currentPage === 'education' ? 'text-purple-400' : ''}`}>
                  Education
                </button>
                <button onClick={() => navigateTo('projects')} className={`text-left hover:text-purple-400 transition ${currentPage === 'projects' ? 'text-purple-400' : ''}`}>
                  Projects
                </button>
                <button onClick={() => navigateTo('certifications')} className={`text-left hover:text-purple-400 transition ${currentPage === 'certifications' ? 'text-purple-400' : ''}`}>
                  Certifications
                </button>
                <button onClick={() => navigateTo('hobbies')} className={`text-left hover:text-purple-400 transition ${currentPage === 'hobbies' ? 'text-purple-400' : ''}`}>
                  Hobbies
                </button>
                <button onClick={() => navigateTo('contact')} className={`text-left hover:text-purple-400 transition ${currentPage === 'contact' ? 'text-purple-400' : ''}`}>
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'education' && <EducationPage />}
      {currentPage === 'projects' && <ProjectsPage />}
      {currentPage === 'certifications' && <CertificationsPage />}
      {currentPage === 'hobbies' && <HobbiesPage />}
      {currentPage === 'contact' && <ContactPage />}

      <footer className="bg-slate-900 border-t border-purple-500/20 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2025 Nitin Shrivastava. All rights reserved.</p>
          <p className="mt-2">Pimpri Chinchwad University | Computer Engineering</p>
        </div>
      </footer>
    </div>
  );
}