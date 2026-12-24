const TermSelect = ({terms,value,onChange}) => {
  return (
    <label className="flex flex-col gap-1 text-sm">
      ภาคเรียน
      <select value={value} onChange={e=> onChange(e.target.value)} className="min-h-11 w-full rounded-lg bg-white px-3 text-base text-slate-900 md:w-44">
        {terms.map(t => <option key={t} value={t}>{t}</option>)}
    </select>
    </label>
  );
};


export default TermSelect