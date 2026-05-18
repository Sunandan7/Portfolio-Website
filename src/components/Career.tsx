import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> qualification
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Master of Computer Applications (MCA)</h4>
                <h5>Kalinga Institute of Industrial Technology</h5>
              </div>
              <h3>2024-2026</h3>
            </div>
            <p>
              Pursuing my Master's degree with a focus on advanced computer applications, software development methodologies, and modern web technologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Science in Computer Science</h4>
                <h5>Kalinga Institute of Industrial Technology</h5>
              </div>
              <h3>2022-2024</h3>
            </div>
            <p>
              Completed undergraduate studies focusing on computer science fundamentals, programming languages, and software engineering.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary</h4>
                <h5>Kendriya Vidyalaya Kandhamal Phulbani</h5>
              </div>
              <h3>2019-2021</h3>
            </div>
            <p>
              Completed higher secondary education.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary</h4>
                <h5>Kendriya Vidyalaya Kandhamal Phulbani</h5>
              </div>
              <h3>2019</h3>
            </div>
            <p>
              Completed secondary education.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
