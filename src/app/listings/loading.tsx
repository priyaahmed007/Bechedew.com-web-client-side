import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => (
  <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3">
    {[1, 2, 3, 4, 5, 6].map((item) => <Skeleton key={item} className="h-96" />)}
  </div>
);

export default Loading;
