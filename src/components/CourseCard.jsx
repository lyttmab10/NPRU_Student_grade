import ScoreBreakdown from "./ScoreBreakedown";
const CourseCard = ({course:c}) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm font-bold tet-teal-800">{c.code} | {c.credit} หน่วยกิต</p>  
        <h2 className="mt-1 text-lg font-bold">{c.name}</h2>
        <div className="my-4 flex items-center justify-between"><p><b className="text-3xl">{c.score}/100</b></p>
        <strong className="rounded-xl bg-teal-50 px-3 py-2 text-teal-900">เกรด {c.grade}</strong>
        </div>
        
        <ScoreBreakdown work={c.work} mid={c.mid} final={c.final}/>
    
    </article>
  );
};

export default CourseCard