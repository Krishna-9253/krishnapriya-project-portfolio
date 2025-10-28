import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import Footer from "../components/Footer";

const projects = [
  {
    title: "Krishnapriya Project Portfolio",
    description: "A personal portfolio web app built with Next.js, React, and Tailwind CSS to showcase my projects, skills, and contact info. Features responsive design, dark mode, and interactive project cards with GitHub links.",
    tech: "Next.js, React, and Tailwind CSS",
    link: "https://github.com/Krishna-9253/tailwind-profile-card",
    image: "/images/project.png"
  },
  {
    title: "Tailwind Profile Card",
    description: "Mini React project: Profile Card built with Tailwind CSS.",
    tech: "React.js, Tailwind CSS",
    link: "https://github.com/Krishna-9253/tailwind-profile-card",
    image: "/images/card.png"
  },
  {
    title: "Krishnapriya Portfolio",
    description: "Mini React project: Personal portfolio.",
    tech: "React.js, Chakra UI",
    link: "https://github.com/Krishna-9253/krishnapriya-portfolio",
    image: "/images/portfolio.png"
  },
  {
    title: "SocialPulse",
    description: "SocialPulse is a React & Node.js analytics dashboard that visualizes social media engagement metrics like likes, comments, and shares. It uses MongoDB for data storage and Chakra UI for a responsive, modern interface. Designed to help users track and analyze their social media activity in a secure and interactive way.",
    tech: "Frontend: React, Chakra UI, Chart.js, Axios, React Router. Backend: Node.js, Express.js, MongoDB, Mongoose, JWT",
    link: "https://github.com/Krishna-9253/SocialPulse",
    image: "/images/socialpulse.png"
  },
  {
    title: "MediacraftHub",
    description: "Developed a full-stack web app for managing video editing and voice-over services using React, Node.js, and MongoDB. Built responsive UIs and integrated APIs to improve workflow and user experience.",
    tech: "React, Node.js, MongoDB",
    link: "https://github.com/Krishna-9253/MediacraftHub",
    image: "/images/mediacraft.png"
  }
];

const Home: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="text-center py-20 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <h1 className="text-5xl font-bold mb-4">Hi, I'm Krishnapriya</h1>
        <p className="text-lg max-w-xl mx-auto">
          I'm a developer passionate about building web applications and solving real-world problems.
        </p>
      </section>

      <section id="projects" className="container mx-auto px-5 py-10">
        <h2 className="text-4xl font-bold mb-10 text-center">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </div>
      </section>

      <section id="contact" className="text-center py-10">
        <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
        <p>Email: <a href="mailto:krishnaiduvungal@gmail.com" className="text-blue-500">krishnaiduvungal@gmail.com</a></p>
        <p className="mt-2">LinkedIn: <a href="https://www.linkedin.com/in/krishnapriya1103" className="text-blue-500">linkedin.com/in/krishnapriya1103</a></p>
        <p className="mt-2">GitHub: <a href="https://github.com/Krishna-9253" className="text-blue-500">github.com/Krishna-9253</a></p>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
