import { useSelector, useDispatch } from "react-redux";
import "../styles/Jobs.css";
import { useEffect } from "react";
import { getJobs } from "../services/apis";
import { setResponses } from "../store/responses";

const Jobs = () => {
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

  const jobs = useSelector((state) => state.responses.jobs || []);

  if (!jobs.length) {
    return <h3 className="empty-msg">No recommendations yet.</h3>;
  }

  return (
    <div className="jobs-container">
      <h2 className="jobs-heading">Recommended Jobs for You</h2>

      <div className="jobs-grid">
        {jobs.map((job, index) => (
          <div className="job-card" key={index}>
            <h3 className="job-title">{job.title}</h3>
            <p className="job-org">{job.organization}</p>

            <p className="job-detail">
              <strong>📍 Location:</strong> {job.address}
            </p>

            <p className="job-detail">
              <strong>💰 Salary:</strong> {job.salary}
            </p>

            <div className="skills-wrapper">
              {job.skills.map((skill, i) => (
                <span className="skill-pill" key={i}>{skill}</span>
              ))}
            </div>

            <button className="apply-btn">Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;
