import { RevealOnSroll } from "../RevealOnScroll";

export const Projects = () => {
    return (
      <section 
        id="projects" 
        className="min-h-screen flex items-center justify-center py-20"
        >
          <RevealOnSroll>
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                {" "}
                Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-white/10 hover:translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2"> Cloud Platform/Web Development</h3>
                    <p className="text-gray-400 mb-4">
                       Scalable cloud infrasturcture management with real-time monitoring and automated scaling
                    </p>
                    <div>
                        {["React", "Node,js", "AWS", "Docker"].map((tech, key) => (
                           <span 
                           key={key}
                             className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                        "
                         >
                           {tech};
                         </span>
                        ))};
                    </div>

                    <div className="flex justify-between items-center">
                        <a href="#" 
                          className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                        > 
                          {" "}
                        View Project {" "}
                        </a>
                    </div>
                </div>

                <div className="p-6 rounded-xl border border-white/10 hover:translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2"> Business Branding</h3>
                    <p className="text-gray-400 mb-4">
                    We make unique identity for your business that makes it recognizable and memorable to your clients as you desire.
                    </p>
                    <div>
                        {["Adobe", "figma", "Social-media", "product promotion"].map((tech, key) => (
                           <span 
                           key={key}
                             className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                        "
                         >
                           {tech};
                         </span>
                        ))};
                    </div>

                    <div className="flex justify-between items-center">
                        <a href="#" 
                          className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                        > 
                          {" "}
                        View Project {" "}
                        </a>
                    </div>
                </div>

                <div className="p-6 rounded-xl border border-white/10 hover:translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2"> Security Technology</h3>
                    <p className="text-gray-400 mb-4">
                       We specialize in advanced surveillance systems, access control, alarm systems, and smart security integrations for homes, businesses, and institutions.
                    </p>
                    <div>
                        {["CCTV Cameras", "IP Cameras", "Motion Sensors", "Smart Security Hubs", "PTZ Cameras"].map((tech, key) => (
                           <span 
                           key={key}
                             className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                        "
                         >
                           {tech};
                         </span>
                        ))};
                    </div>

                    <div className="flex justify-between items-center">
                        <a href="#" 
                          className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                        > 
                          {" "}
                        View Project {" "}
                        </a>
                    </div>
                </div>

                <div className="p-6 rounded-xl border border-white/10 hover:translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2"> Project Management</h3>
                    <p className="text-gray-400 mb-4">
                       Committed to delivering projects on time, within budget, with top-notch standards. Specialize in planning, executing, and overseeing projects across various industries — including construction, IT, engineering, and business development.
                    </p>
                    <div>
                        {["Microsoft Project", "Google Workspace", "FreshBooks"].map((tech, key) => (
                           <span 
                           key={key}
                             className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                        "
                         >
                           {tech};
                         </span>
                        ))};
                    </div>

                    <div className="flex justify-between items-center">
                        <a href="#" 
                          className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                        > 
                          {" "}
                        View Project {" "}
                        </a>
                    </div>
                </div>
            </div>
          </div>
          </RevealOnSroll>
      </section>
    );
};