import "../styles/Roadmaps.css";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { getJobs } from "../services/apis";
import { setResponses } from "../store/responses";
import Navbar from "./Navbar";

const Roadmaps = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await getJobs();
      console.log("API RESPONSE:", res);

      if (res && res.data && res.data.data) {
        dispatch(setResponses(res.data.data));  // <-- IMPORTANT
      }
    };

    fetchJobs();
  }, [dispatch]);

  const roadmaps = useSelector((state) => state.responses.roadmaps || []);

  if (!roadmaps.length) {
    return <h3 className="empty-msg">No roadmaps available yet.</h3>;
  }

  return (
    <>
    <Navbar></Navbar>
    <div className="roadmap-container">
      <h2 className="roadmap-heading">Career Roadmaps</h2>

      <div className="roadmap-grid">
        {roadmaps.map((item, idx) => (
          <div className="roadmap-card" key={idx}>
            <h3 className="roadmap-title">{item.title}</h3>

            {/* Steps */}
            <div className="steps-section">
              <h4 className="section-header">Steps to Follow:</h4>

              <ol className="steps-list">
                {item.steps.map((step, i) => (
                  <li key={i} className="step-item">
                    <span className="step-number">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Resources */}
            <div className="resources-section">
              <h4 className="section-header">Helpful Resources:</h4>

              <ul className="resource-list">
                {item.resources.map((res, rIndex) => (
                  <li key={rIndex} className="resource-item">
                    <span className="resource-name">{res.name}</span>
                    <span className="resource-type">({res.type})</span>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resource-link"
                    >
                      Visit
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Roadmaps;
