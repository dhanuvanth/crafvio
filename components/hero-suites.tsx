import {
  AudioLines,
  Clapperboard,
  FileText,
  ImageIcon,
  Mic,
  Scissors,
  Sparkles,
  Subtitles,
  Type,
  WandSparkles,
  Zap,
} from "lucide-react";

const suites = [
  {
    id: "image",
    name: "Image",
    Icon: ImageIcon,
    tools: [
      { label: "Cutout", Icon: Scissors },
      { label: "Upscale", Icon: Zap },
      { label: "Generate", Icon: Sparkles },
    ],
  },
  {
    id: "video",
    name: "Video",
    Icon: Clapperboard,
    tools: [
      { label: "Text to video", Icon: Type },
      { label: "Captions", Icon: Subtitles },
      { label: "Cleanup", Icon: WandSparkles },
    ],
  },
  {
    id: "audio",
    name: "Audio",
    Icon: AudioLines,
    tools: [
      { label: "Noise", Icon: Mic },
      { label: "Transcript", Icon: FileText },
      { label: "Enhance", Icon: Sparkles },
    ],
  },
] as const;

export function HeroSuites() {
  return (
    <div
      className="hero-suites relative mx-auto w-full max-w-[38rem] xl:max-w-[42rem]"
      aria-hidden="true"
    >
      <div className="hero-suites-glow absolute left-1/2 top-[18%] size-[70%] -translate-x-1/2 rounded-full bg-[#dfff63]/30 blur-3xl dark:bg-[#dfff63]/12" />
      <div className="hero-suites-glow-delay absolute bottom-[8%] right-[6%] size-[48%] rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-4">
        {suites.map((suite) => {
          const SuiteIcon = suite.Icon;
          return (
            <div
              key={suite.id}
              className="flex min-h-[26rem] flex-col rounded-[1.75rem] border border-white/70 bg-white/55 p-4 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-black/40"
            >
              <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#dfff63] text-slate-950 shadow-sm">
                <SuiteIcon className="size-5" strokeWidth={1.85} />
              </div>
              <p className="mt-3 text-center text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                {suite.name}
              </p>

              <div className="mt-6 flex flex-1 flex-col items-center justify-between gap-5 py-2">
                {suite.tools.map((tool) => {
                  const ToolIcon = tool.Icon;
                  return (
                    <div key={tool.label} className="flex flex-col items-center">
                      <div className="grid size-12 place-items-center rounded-full bg-white shadow-md shadow-slate-900/10 ring-1 ring-slate-200/80 dark:bg-black dark:ring-white/15">
                        <ToolIcon className="size-4 text-slate-700 dark:text-[#dfff63]" strokeWidth={1.75} />
                      </div>
                      <span className="mt-2 max-w-[5.5rem] text-center text-[0.62rem] font-semibold leading-tight tracking-tight text-slate-500 dark:text-slate-400">
                        {tool.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative z-10 mt-5 flex justify-center">
        <div className="rounded-full border border-slate-200/80 bg-white/90 px-4 py-2 text-[0.68rem] font-semibold tracking-tight text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur dark:border-white/10 dark:bg-black/80 dark:text-slate-200">
          One workspace · Image, video &amp; audio
        </div>
      </div>
    </div>
  );
}
