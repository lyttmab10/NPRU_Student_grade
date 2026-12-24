import CourseCard from "./CourseCard"

const CourseList = () => {
  const courses = [
  { code: "SE101", credit: 3, name: "การพัฒนาเว็บมือถือ", score: 84, grade: "A",work:35,mid:30,final:15 },
  { code: "SE102", credit: 3, name: "webService", score: 75, grade: "B+" ,work:30,mid:25,final:15 },
  { code: "SE103", credit: 3, name: "Component", score: 80, grade: "A" ,work:35,mid:30,final:15 },
];

  
  return (
    <div className="mt-4 space-y-4">
       {courses.map(c =>(<CourseCard key={c.code} course={c}/>))}
    </div>
  );
};

export default CourseList