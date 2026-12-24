import "./App.css";
import GradeHeader from "./component/GradeHeader"
import CourseList from "./component/CourseList";
import StudentNav from "./component/StudentNav";

function App() {
  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
      <StudentNav/>
      <GradeHeader />
      <CourseList />

      <div>
        
      </div>

    </main>
  );
}

export default App;