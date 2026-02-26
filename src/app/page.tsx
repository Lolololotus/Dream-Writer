import Sky from "@/components/Sky";
import Sea from "@/components/Sea";
import GuardianLighthouse from "@/components/GuardianLighthouse";

/**
 * Main Home Page for Dream Writer.
 * Implements a 60:40 responsive split (Sky:Sea).
 */
export default function Home() {
  return (
    <main className="flex flex-col h-screen overflow-hidden">
      <GuardianLighthouse />

      {/* 60% Sky Area */}
      <div className="flex-none h-[60%]">
        <Sky />
      </div>

      {/* 40% Sea Area */}
      <div className="flex-none h-[40%]">
        <Sea />
      </div>
    </main>
  );
}
