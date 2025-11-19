import "../styles/Questions.css";
import questionsData from "../services/questions";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setResponses } from "../store/responses";
import { toast } from "react-toastify";
import { getRecommendations } from "../services/apis"; 

const Questions = () => {
  
  const [questions, setQuestions] = useState(
    questionsData.map((q) => ({ ...q }))
  );

  const [index, setIndex] = useState(0);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleOptionSelect = (optIdx) => {
    const q = questions[index];
    const updated = [...questions];

    if (q.type === "single") {
      updated[index].answer = optIdx;
    } else {
      let current = q.answer || [];
      updated[index].answer = current.includes(optIdx)
        ? current.filter((i) => i !== optIdx)
        : [...current, optIdx];
    }

    setQuestions(updated);
  };

  const handleNext = () => {
    const q = questions[index];
    const answer = q.answer;

    const noAnswer =
      (q.type === "single" && (answer === null || answer === undefined)) ||
      (q.type === "multi" && (!answer || answer.length === 0));

    if (noAnswer) {
      toast.error("Please select an option");
      return;
    }

    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      // Convert answers into readable form
      const finalPayload = questions.map((q) => ({
        id: q.id,
        question: q.question,
        answer:
          q.type === "single"
            ? q.options[q.answer]
            : q.answer.map((i) => q.options[i]),
      }));

      // Send to backend
      getRecommendations(finalPayload)
        .then((res) => {
          if (!res.error) {
            dispatch(setResponses(res.data));
            toast.success("Responses submitted!");

            setTimeout(() => {
              navigate("/dashboard");
            }, 1500);
          } else {
            toast.error("Submission failed. Please try again.");
          }
        })
        .catch((err) => {
          console.error(err);
          toast.error("Submission failed. Please try again.");
        });
    }
  };

  const handleBack = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div className="questions-container">
      <div className="question-header">
        <h2>Question {index + 1}</h2>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((index + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="question-block">
        <h3 className="question-text">{questions[index].question}</h3>

        <ul className="options-list">
          {questions[index].options.map((option, optIdx) => (
            <li
              key={optIdx}
              className={`option-card ${
                questions[index].type === "single"
                  ? questions[index].answer === optIdx
                    ? "selected"
                    : ""
                  : questions[index].answer?.includes(optIdx)
                  ? "selected"
                  : ""
              }`}
              onClick={() => handleOptionSelect(optIdx)}
            >
              {option}
            </li>
          ))}
        </ul>

        <div className="button-row">
          <button className="back-btn" onClick={handleBack} disabled={index === 0}>
            Back
          </button>
          <button className="next-btn" onClick={handleNext}>
            {index === questions.length - 1 ? "Submit" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Questions;
