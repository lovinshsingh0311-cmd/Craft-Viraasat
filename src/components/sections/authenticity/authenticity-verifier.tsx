import { useEffect, useRef, useState } from "react";
import { Info, ShieldCheck } from "lucide-react";
import { passportMotion } from "@/animations";
import { DigitalPassport } from "@/components/common/passport/digital-passport";
import { VerifierTransition } from "@/components/motion";
import { analysisStages, demoDisclosure, demoPassport } from "@/data/passport";
import { getDemoAnalysisResult, validateCraftImage } from "@/lib/authenticity-demo";
import { VerifierUpload, type SelectedCraftImage } from "./verifier-upload";
import { AnalysisState } from "./analysis-state";
import { VerificationResult } from "./verification-result";

export function AuthenticityVerifier() {
  const [image, setImage] = useState<SelectedCraftImage | null>(null);
  const [error, setError] = useState("");
  const [selecting, setSelecting] = useState(false);
  const [state, setState] = useState<"upload" | "analysis" | "result">("upload");
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const selectionVersion = useRef(0);
  const resultHeading = useRef<HTMLDivElement>(null);

  useEffect(() => () => { if (image) URL.revokeObjectURL(image.src); }, [image]);
  useEffect(() => () => { selectionVersion.current += 1; }, []);
  useEffect(() => {
    if (state !== "analysis" || paused) return;
    const timer = window.setTimeout(() => {
      if (stage < analysisStages.length - 1) setStage((value) => value + 1);
      else setState("result");
    }, passportMotion.stageMs);
    return () => window.clearTimeout(timer);
  }, [state, stage, paused]);
  useEffect(() => { if (state === "result") resultHeading.current?.focus({ preventScroll: true }); }, [state]);

  function reset() {
    selectionVersion.current += 1;
    setImage(null); setError(""); setSelecting(false); setStage(0); setPaused(false); setState("upload");
  }
  async function select(files: File[]) {
    if (files.length === 0) return;
    const version = ++selectionVersion.current;
    setImage(null); setError(""); setSelecting(false);
    if (files.length !== 1) { setError("Choose one craft photograph at a time."); return; }
    const file = files[0];
    if (!file) return;
    const validation = validateCraftImage(file);
    if (validation) { setError(validation); return; }
    setSelecting(true);
    let src = "";
    try {
      src = URL.createObjectURL(file);
      await new Promise<void>((resolve, reject) => {
        const preview = new Image();
        preview.onload = () => preview.naturalWidth > 0 ? resolve() : reject(new Error("Empty image"));
        preview.onerror = () => reject(new Error("Image could not be decoded"));
        preview.src = src;
      });
      if (version !== selectionVersion.current) { URL.revokeObjectURL(src); return; }
      setImage({ src, name: file.name });
    } catch {
      if (src) URL.revokeObjectURL(src);
      if (version === selectionVersion.current) setError("This photograph could not be opened. Choose another JPG, PNG or WEBP image.");
    } finally {
      if (version === selectionVersion.current) setSelecting(false);
    }
  }
  const result = getDemoAnalysisResult();
  return <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
    <div className="min-w-0">
      <div className="mb-7 flex items-start gap-3 rounded-sm border border-gold/25 bg-gold/5 p-4"><Info className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" /><p className="type-caption text-muted-foreground"><strong className="font-semibold text-gold">Demonstration, not authentication.</strong> {demoDisclosure}</p></div>
      <div ref={resultHeading} tabIndex={-1} aria-label={state === "result" ? "Demonstration result" : "Craft verifier"} className="verifier-panel rounded-sm border border-border p-6 sm:p-8">
        <VerifierTransition state={state}>
          {state === "upload" && <VerifierUpload image={image} error={error} selecting={selecting} onSelect={(files) => { void select(files); }} onAnalyze={() => { if (image && !error && !selecting) { setStage(0); setPaused(false); setState("analysis"); } }} onReset={reset} />}
          {state === "analysis" && image && <AnalysisState image={image} stage={stage} paused={paused} onPause={() => setPaused((value) => !value)} onReset={reset} />}
          {state === "result" && <VerificationResult passport={result.passport} onReset={reset} />}
        </VerifierTransition>
      </div>
      <p className="type-caption mt-5 flex items-center gap-2 text-muted-foreground"><ShieldCheck className="size-4 text-gold" aria-hidden="true" />Transparency is part of the craft.</p>
    </div>
    <div className="min-w-0">
      <div className="mb-5 flex items-center justify-between gap-4"><p className="type-label text-gold">{state === "result" ? "Your demonstration passport" : "An illustrative passport preview"}</p><span className="passport-label shrink-0 text-muted-foreground">01 / Varanasi</span></div>
      <DigitalPassport passport={demoPassport} />
    </div>
  </div>;
}
