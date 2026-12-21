import { Check, Pause, Play, RotateCcw } from "lucide-react";
import { AnalysisRing, AnalysisScan, VerifierTransition } from "@/components/motion";
import { ImagePreview } from "./image-preview";
import { Button } from "@/components/ui/button";
import { analysisStages } from "@/data/passport";
import { getAnalysisProgress } from "@/lib/authenticity-demo";
import type { SelectedCraftImage } from "./verifier-upload";

export function AnalysisProgress({ stage }: { stage: number }) {
  const progress = getAnalysisProgress(stage);
  return <div className="mt-6 flex items-center gap-5"><div className="relative"><AnalysisRing progress={progress} /><span className="type-caption absolute inset-0 flex items-center justify-center text-gold">{progress}%</span></div><div className="min-w-0"><p className="type-label text-gold">Demonstration in progress</p><p className="type-caption mt-2 text-muted-foreground">Stage {stage + 1} of {analysisStages.length}</p></div><div role="progressbar" aria-label="Demonstration progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="sr-only" /></div>;
}

export function AnalysisState({ image, stage, paused, onPause, onReset }: { image: SelectedCraftImage; stage: number; paused: boolean; onPause: () => void; onReset: () => void }) {
  return <div><h3 className="type-subheading">A closer look at the craft.</h3><p className="type-caption mt-3 text-muted-foreground">Simulated analysis · illustrative sequence, not image recognition.</p>
    <div className="relative mt-6 overflow-hidden"><ImagePreview src={image.src} name={image.name} /><AnalysisScan paused={paused} /></div>
    <AnalysisProgress stage={stage} />
    <div role="status" className="mt-6 min-h-14"><VerifierTransition state={String(stage)}><p className="font-serif text-2xl">{analysisStages[stage]?.message}</p></VerifierTransition></div>
    <ol className="mt-5 space-y-3">{analysisStages.map((item, index) => <li key={item.name} className={`type-caption flex items-center gap-3 ${index <= stage ? "text-foreground" : "text-muted-foreground"}`}><span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-gold/35 text-gold">{index < stage ? <Check className="size-3" aria-hidden="true" /> : index + 1}</span>{item.name}{index === stage && <span className="passport-label text-gold">{paused ? "Paused" : "Current"}</span>}</li>)}</ol>
    <div className="mt-7 flex flex-wrap gap-3"><Button variant="outline" onClick={onPause}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}{paused ? "Resume demonstration" : "Pause demonstration"}</Button><Button variant="ghost" onClick={onReset}><RotateCcw aria-hidden="true" />Cancel demonstration</Button></div>
  </div>;
}
