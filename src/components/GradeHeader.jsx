import TermSelect from "./TermSelect"
import GradeSummary from "./GradeSummary"


const GradeHeader = () => {
const terms = ["1/2568","2/2568","1/2569","2/2569"]
const summary = {gpa:3.89, count:90, credits:122} 

  return (
    <header className="rounded-2xl bg-teal-900 p-5 text-white sm:p-6">
        <p className="text-sm text-teal-100">มหาวิทยาลัยราชภัฎนครปฐม</p>
        <div className="my-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-bold sm:text-3xl">ตรวจสอบคะแนนและเกรด</h1>
         <TermSelect terms={terms}/>
          </div>

        <GradeSummary summary={summary}/>
    </header>
  )
}

export default GradeHeader