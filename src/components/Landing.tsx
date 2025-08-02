import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ClipboardList, Users, LineChart } from "lucide-react";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center py-16 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-[9999]">
      {/* Hero Section */}
      <div className="text-center space-y-8">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight dark:text-white text-black">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
            Tasky
          </span>
        </h1>
        <p className="text-xl sm:text-2xl max-w-2xl mx-auto text-zinc-700 dark:text-zinc-300">
          Your all-in-one task management solution for seamless productivity and collaboration
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 text-white hover:opacity-90 cursor-pointer"
            onClick={() => router.push("/signup")}
          >
            Get Started
          </Button>
          <Button
            className="cursor-pointer"
            size="lg"
            variant="default"
            onClick={() => router.push("/login")}
          >
            Sign In
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
        <FeatureCard
          title="Easy To Use"
          description="Create, update, and assign tasks with ease"
          icon={ClipboardList}
        />
        <FeatureCard
          title="Team Collaboration"
          description="Work together seamlessly with real-time updates"
          icon={Users}
        />
        <FeatureCard
          title="Task Progress"
          description="Monitor progress live with intuitive tracking"
          icon={LineChart}
        />
      </div>
    </div>
  );
}

function FeatureCard({ 
  title, 
  description, 
  icon: Icon 
}: { 
  title: string; 
  description: string; 
  icon: React.ComponentType<{ className?: string }> 
}) {
  return (
    <div className="h-full p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700/50 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors z-[9999]">
      <div className="mb-4 p-2 bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 w-fit rounded-xl text-white dark:text-white">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-semibold mb-2 dark:text-white text-black">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400">{description}</p>
    </div>
  );
}
