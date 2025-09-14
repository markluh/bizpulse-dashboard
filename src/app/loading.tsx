import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/logo";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
        <Logo />
        <div className="ml-auto flex items-center gap-2">
            <Skeleton className="h-9 w-32" />
            <Skeleton className="h-9 w-32" />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <Skeleton className="h-[450px]" />
          </div>
          <div className="flex flex-col gap-4">
            <Skeleton className="h-[450px]" />
            <Skeleton className="h-[300px]" />
          </div>
        </div>
      </main>
    </div>
  );
}
