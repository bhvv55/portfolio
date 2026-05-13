export default function Portfolio() {
  const projects = [
    {
      title: "GenAI-Based Crowd Threat Narrator",
      description:
        "Building a real-time AI-powered crowd intelligence system for detecting density variations, motion anomalies, and panic behavior from CCTV video streams.",
      tech: [
        "Python",
        "YOLOv8",
        "DeepSORT",
        "LSTM",
        "FastAPI",
        "Kafka",
        "MongoDB",
        "React",
      ],
      status: "Ongoing",
    },
    {
      title:
        "Banana Leaf Disease Detection using MobileNetV2",
      description:
        "Developed a deep learning model using MobileNetV2 for banana leaf disease classification with 96% accuracy and explainable AI visualization using Grad-CAM.",
      tech: [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "MobileNetV2",
        "Grad-CAM",
      ],
      status: "Completed",
    },
    {
      title: "Smart Staircase Illumination System",
      description:
        "Designed and implemented an automated staircase lighting system using Raspberry Pi and IR sensors for real-time lighting control and energy efficiency.",
      tech: [
        "Raspberry Pi",
        "Python",
        "IR Sensors",
        "Embedded Systems",
      ],
      status: "Completed",
    },
  ];

  const skills = [
    "Python",
    "SQL",
    "Power BI",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "TensorFlow",
    "Keras",
    "React",
    "FastAPI",
    "MongoDB",
    "MySQL",
    "Data Analysis",
    "Data Visualization",
    "JavaScript",
    "GitHub",
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 p-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Hero Section */}
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h1 className="text-5xl font-bold mb-4">Hi, I'm P Bhavana</h1>
              <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
                Data Analyst | Python | SQL | Power BI | Machine Learning
                <br />
                Integrated M.Tech student in Computer Science with Data Science
                at VIT Vellore passionate about AI, analytics, and real-world
                problem solving.
              </p>

              <div className="mt-6 flex gap-4 flex-wrap">
                <a
                  href="https://github.com/bhvv55"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white px-6 py-3 rounded-2xl shadow hover:scale-105 transition"
                >
                  View Projects
                </a>

                <a
                  href="mailto:pullurubhavana@gmail.com"
                  className="border border-black px-6 py-3 rounded-2xl hover:bg-black hover:text-white transition"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-gray-200">
              <img
                src="/photo.jpeg"
                alt="P Bhavana"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* About */}
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            I am an Integrated M.Tech student in Computer Science with Data
            Science at VIT Vellore with strong skills in Python, SQL, machine
            learning, and data analytics. I have experience in exploratory data
            analysis, deep learning model development, computer vision, and
            Power BI dashboard creation. I enjoy transforming raw datasets into
            actionable insights and building intelligent AI-driven systems for
            solving real-world problems.
          </p>
        </section>

        {/* Skills */}
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <h2 className="text-3xl font-bold mb-8">Skills</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-2xl p-4 text-center font-semibold shadow-sm hover:shadow-md transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <h2 className="text-3xl font-bold mb-8">Projects</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-6 shadow hover:shadow-xl transition"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-2xl font-semibold">
                    {project.title}
                  </h3>

                  <span className="bg-gray-200 text-sm px-3 py-1 rounded-full whitespace-nowrap">
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-black text-white text-sm px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <h2 className="text-3xl font-bold mb-6">Education</h2>

          <div className="border-l-4 border-black pl-6 space-y-8">
            <div>
              <h3 className="text-2xl font-semibold">
                Vellore Institute of Technology (VIT), Vellore
              </h3>
              <p className="text-gray-600 text-lg mt-2">
                Integrated M.Tech in Computer Science with Data Science
                <br />
                Sept 2022 - Present
                <br />
                CGPA: 8.28
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">
                Sai Sri Chaithanya Junior College
              </h3>
              <p className="text-gray-600 text-lg mt-2">
                Board of Intermediate Education (MPC)
                <br />
                Jun 2020 - May 2022
                <br />
                Marks: 955 / 1000
                <br />
                Palamaner, Andhra Pradesh
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">
                Sri Sarada English Medium School
              </h3>
              <p className="text-gray-600 text-lg mt-2">
                Board of Secondary Education
                <br />
                Apr 2020
                <br />
                CGPA: 10.0
                <br />
                Palamaner, Andhra Pradesh
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-black text-white rounded-3xl shadow-lg p-10 text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-lg text-gray-300 mb-3">
            Open to learning opportunities, internships, and collaborations.
          </p>

          <p className="text-lg text-gray-400 mb-6">
            pullurubhavana@gmail.com
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://www.linkedin.com/in/bhavana-datascience"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/bhvv55"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition"
            >
              GitHub
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
