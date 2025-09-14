import { Activity } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2" aria-label="BizPulse home">
      <div className="p-2 bg-primary/10 rounded-lg">
        <Activity className="h-5 w-5 text-primary" />
      </div>
      <h1 className="text-lg font-bold tracking-tight">BizPulse</h1>
    </div>
  );
}
