import { SmoothScrollHero } from "@/components/home/hero";
import DefaultSwapy from "@/components/home/features";

export default function Home() {
  return (
    <div>
      <SmoothScrollHero />
      <div className="bg-white px-4 md:px-8 py-12">
        <h2 className="text-4xl font-bold text-center mb-12 text-zinc-900">
          Hospital Management Dashboard
        </h2>
        <DefaultSwapy />
      </div>
    </div>
  );
}
