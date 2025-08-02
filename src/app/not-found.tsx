"use client"
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { AuroraBackground } from "@/components/aurora-background";

const NotFound = () => {
  const router = useRouter();

  return (
    <AuroraBackground>
    <div className="flex flex-col items-center justify-center min-h-screen w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center space-y-8 relative z-[9999]">
        <h1 className="text-8xl font-bold tracking-tight">
          4
          <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
            0
          </span>
          4
        </h1>
        <h2 className="text-3xl sm:text-4xl font-semibold">Page Not Found</h2>
        <p className="text-xl max-w-2xl mx-auto text-zinc-700 dark:text-zinc-300">
          {`Oops! The page you're looking for seems to have wandered off into the digital wilderness.`}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 text-white hover:opacity-90 cursor-pointer"
            onClick={() => router.push("/")}
          >
            Back home
          </Button>
        </div>
      </div>

      
    </div>
    </AuroraBackground>
  );
};

export default NotFound;