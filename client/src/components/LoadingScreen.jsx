import { Loader2 } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-red-400 via-gray-400 to-red-400 text-white gap-4">
      <div className="flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-red-500 animate-spin drop-shadow-[0_0_15px_#ef4444]" />
      </div>
      <span className="text-lg font-semibold tracking-wide text-gray-200 animate-pulse">
        Loading<span className="text-red-400">...</span>
      </span>
      <p className="text-sm text-gray-400 italic mt-2 animate-fade-in">
        Please wait — preparing your experience.
      </p>
    </div>
  );
}
