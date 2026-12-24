const GradeSummary = ({summary}) => {
  const {gpa, count, credits} = summary
  return <p aris-live="polite" className="border-teal-700 pt-4">
    <b className="text-amber-200">GPA {gpa}</b>
    {' | '}{count}วิชา | {credits} หน่วยกิต
  </p>;
  };

export default GradeSummary