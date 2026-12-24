import ScoreRow from "./ScoreRow"

const ScoreBreakdown = ({work, mid , final}) => {
  return (
    <details className="border-t border-slate-200">
      <summary className="min-h-11 cursor-pointer pt-3 font-bold text-teal-800 focus-visible:outline-2">คะแนนแยกส่วน</summary>
        <div className="space-y-1 rounded-lg bg-slate-50 p-3">
          <ScoreRow label="งานและแบบฝึกหัด" value={work} max={40}/>
          <ScoreRow label="กลางภาค" value={mid} max={30}/>
          <ScoreRow label="ปลายภาค" value={final} max={30}/>
      
     
        </div>
    </details>
  );
};

export default ScoreBreakdown