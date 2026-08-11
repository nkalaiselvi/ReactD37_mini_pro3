import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.sampleapis.com/codingresources/codingResources")
      .then((response) => response.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>Course Dashboard</h1>

      {loading ? (
        <h2>Loading courses...</h2>
      ) : (
        <div className="course-list">
          {courses.slice(0, 6).map((course, index) => (
            <div className="course-card" key={index}>
              <h2>{course.description}</h2>

              <p>
                <strong>Trainer:</strong> {course.author}
              </p>

              <p>
                <strong>Duration:</strong> 6 Weeks
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
