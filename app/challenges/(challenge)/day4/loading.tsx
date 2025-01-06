import { ArrowPathIcon } from "@heroicons/react/24/outline";

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-96 bg-slate-100">
      <div className="loader">
        <ArrowPathIcon className="size-20 text-primary_green animate-spin repeat-infinite transition duration-1000" />
      </div>
    </div>
  );
}
