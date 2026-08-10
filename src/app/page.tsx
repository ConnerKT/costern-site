import Hero from "@/components/Hero";
import StatusMarquee from "@/components/StatusMarquee";
import NowPlaying from "@/components/NowPlaying";
import Projects from "@/components/Projects";
import Activity from "@/components/Activity";
import ActivityCategories from "@/components/ActivityCategories";
import Articles from "@/components/Articles";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-16">
      <Hero />
      <div className="my-8">
        <StatusMarquee />
      </div>
      <div className="flex flex-col gap-10">
        <NowPlaying />
        <Projects />
        <Activity />
        <ActivityCategories />
        <Articles />
      </div>
      <div className="h-10" />
    </main>
  );
}
