import "../styles/About.css";
import Navbar from "./Navbar";

const About = () => {
  return (
    <>
    <Navbar />  
    <div className="about-container">

      <section className="hero-section">
        <h1>About JobPath</h1>
        <p>Your trusted guide to finding the right career path.</p>
      </section>

      <section className="about-content">

        <div className="about-card">
          <h2>🌟 Our Mission</h2>
          <p>
            JobPath helps blue-collar and entry-level workers discover the best 
            job opportunities based on their skills, interests, and location.
          </p>
        </div>

        <div className="about-card">
          <h2>🤝 Why We Exist</h2>
          <p>
            Many job seekers lack guidance. JobPath provides personalized 
            recommendations and clear roadmaps so you can build a brighter future.
          </p>
        </div>

        <div className="about-row">

          <div className="about-card small-card">
            <h3>🎯 Personalized Jobs</h3>
            <p>Find jobs that match your skills, location, and salary expectations.</p>
          </div>

          <div className="about-card small-card">
            <h3>📘 Learning Roadmaps</h3>
            <p>Step-by-step guides to help you grow and reach your goals.</p>
          </div>

          <div className="about-card small-card">
            <h3>💼 Verified Companies</h3>
            <p>We only recommend real & verified organizations in India.</p>
          </div>

        </div>

      </section>
    </div>
    </>
  );
};

export default About;
