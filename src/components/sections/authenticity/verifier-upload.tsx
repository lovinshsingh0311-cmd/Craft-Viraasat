import { useRef, useState } from "react";
import { Upload, ImagePlus, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImagePreview } from "./image-preview";
import { cn } from "@/lib/utils";

export interface SelectedCraftImage { src: string; name: string }

export function VerifierUpload({ image, error, selecting, onSelect, onAnalyze, onReset }: { image: SelectedCraftImage | null; error: string; selecting: boolean; onSelect: (files: File[]) => void; onAnalyze: () => void; onReset: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  return <div>
    <h3 className="type-subheading">Verify Your Craft</h3><p className="type-body mt-3 text-muted-foreground">Upload a photograph of your handcrafted product to explore its craft identity and provenance.</p>
    <input ref={input} style={{ caretColor: "transparent" }} type="file" accept="image/jpeg,image/png,image/webp" aria-label="Upload craft photograph" aria-describedby="craft-upload-help craft-upload-error" className="sr-only" onChange={(event) => { onSelect(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = ""; }} />
    <div className={cn("upload-zone mt-7 rounded-sm border border-dashed p-5 sm:p-8", dragging ? "border-gold bg-gold/10" : "border-gold/35")}
      onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false); }}
      onDrop={(event) => { event.preventDefault(); setDragging(false); onSelect(Array.from(event.dataTransfer.files)); }}>
      {image ? <ImagePreview src={image.src} name={image.name} /> : <button type="button" onClick={() => input.current?.click()} className="flex min-h-52 w-full cursor-pointer flex-col items-center justify-center text-center" disabled={selecting}>
        <span className="upload-symbol mb-6 flex size-16 items-center justify-center rounded-full border border-gold/35"><Upload className="size-6 text-gold" strokeWidth={1.25} aria-hidden="true" /></span>
        <span className="font-serif text-2xl">{selecting ? "Preparing your image…" : "Drop your craft image here"}</span><span className="type-caption mt-2 text-muted-foreground">or browse your device</span>
      </button>}
      <p id="craft-upload-help" className="passport-label mt-5 text-center text-muted-foreground">JPG, PNG & WEBP · up to 10 MB · one image</p>
    </div>
    <p id="craft-upload-error" role="alert" className="type-caption mt-3 text-destructive">{error}</p>
    {image && <div className="mt-4 flex flex-wrap gap-3"><Button variant="ghost" size="sm" onClick={() => input.current?.click()} disabled={selecting}><ImagePlus aria-hidden="true" />Replace image</Button><Button variant="ghost" size="sm" onClick={onReset}><RotateCcw aria-hidden="true" />Reset image</Button></div>}
    <Button size="lg" className="mt-6 w-full" disabled={!image || selecting || !!error} onClick={onAnalyze}>Analyze Craft<ArrowRight aria-hidden="true" /></Button>
    <p className="type-caption mt-4 text-muted-foreground">Your photograph stays in this browser. No image is sent to an AI service or stored.</p>
  </div>;
}
