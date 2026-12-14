import "./app.css";

import {} from "lucide-react";
import GradeHeader from "./components/GradeHeader";
import CourseList from "./components/CourseList";
import StudentNav from "./components/StudentNav";

function App() {
  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6 lg">
      <StudentNav/>
      <GradeHeader/>
      <CourseList/>
    </main>
  );
}

export default App;
