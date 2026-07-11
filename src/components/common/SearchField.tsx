import type { LucideIcon } from "lucide-react";
interface SearchFieldProps {
  icon: LucideIcon;
  label:string;
  value:string;
}

const SearchField=({
  icon:Icon,
  label,
  value,
}:SearchFieldProps)=>{
  return(
    <div className='flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-lime-400 transition'>
      <Icon className='text-lime-400' size={24}/>
      <div>
        <p className='text-sm text-zinc-500'>{label}</p>
        <p className='font-medium'>{value}</p>
      </div>
    </div>
  );
};

export default SearchField;