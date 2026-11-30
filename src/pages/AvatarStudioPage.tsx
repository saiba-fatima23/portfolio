import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CloudLightning,
  Download,
  ImagePlus,
  Info,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import type {
  AvatarConfig,
  AvatarExpression,
  AvatarOutfit,
  AvatarPose,
  HijabStyle,
  MaskStyle,
} from '../types/portfolio';
import {
  AnimeAvatarRenderer,
  exportSvgElementToPngDataUrl,
} from '../components/avatar/AnimeAvatarRenderer';

const SKIN_SWATCHES = ['#F8D9C8', '#F0C4B0', '#E0A98F', '#C68868', '#9E6347', '#6F422D'];
const EYE_SWATCHES = ['#7C3AED', '#38BDF8', '#10B981', '#F59E0B', '#EC4899', '#3B2F2F'];
const HIJAB_SWATCHES = ['#26174A', '#0F172A', '#1E3A8A', '#4C1D95', '#134E4A', '#E2E8F0'];
const HAIR_SWATCHES = ['#191332', '#2E1C14', '#4A2C2A', '#0F172A', '#581C87', '#94A3B8'];

function samplePortraitToneFromImage(dataUrl: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0, 64, 64);
        // Sample center facial region (x: 24..40, y: 20..38)
        const pixels = ctx.getImageData(24, 20, 16, 18).data;
        let r = 0;
        let g = 0;
        let b = 0;
        let count = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          const lum = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
          if (lum > 45 && lum < 240) {
            r += pixels[i];
            g += pixels[i + 1];
            b += pixels[i + 2];
            count++;
          }
        }
        if (!count) return resolve(null);
        const toHex = (n: number) => Math.round(n / count).toString(16).padStart(2, '0');
        resolve(`#${toHex(r)}${toHex(g)}${toHex(b)}`);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

export const AvatarStudioPage: React.FC = () => {
  const { data, saveAvatarAsProfile } = usePortfolio();
  const svgRef = useRef<SVGSVGElement>(null);

  const [draft, setDraft] = useState<AvatarConfig>(() => ({ ...data.avatar }));
  const [uploadedPhoto, setUploadedPhoto] = useState<string>(data.avatar.referencePhotoUrl || '');
  const [characterNotes, setCharacterNotes] = useState<string>('');

  const [apiStatus, setApiStatus] = useState<{
    checked: boolean;
    configured: boolean;
    activeProvider: string | null;
    instructions: string;
  }>({
    checked: false,
    configured: false,
    activeProvider: null,
    instructions: 'Checking /api/avatar/status...',
  });

  const [isGeneratingCloud, setIsGeneratingCloud] = useState(false);
  const [cloudMessage, setCloudMessage] = useState<{ type: 'info' | 'success' | 'warning'; text: string } | null>(
    null
  );
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    fetch('/api/avatar/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.ok) {
          setApiStatus({
            checked: true,
            configured: Boolean(json.configured),
            activeProvider: json.activeProvider,
            instructions: json.instructions,
          });
        } else {
          setApiStatus({
            checked: true,
            configured: false,
            activeProvider: null,
            instructions:
              'Configure GEMINI_API_KEY or OPENAI_API_KEY in server .env to enable cloud neural rendering.',
          });
        }
      })
      .catch(() => {
        setApiStatus({
          checked: true,
          configured: false,
          activeProvider: null,
          instructions:
            'Static deployment detected: Cloud API proxy requires Vite/Node server with GEMINI_API_KEY or OPENAI_API_KEY.',
        });
      });
  }, []);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setCloudMessage({ type: 'warning', text: 'Please select a valid image file (PNG, JPG, WebP).' });
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const result = String(reader.result || '');
      setUploadedPhoto(result);
      const sampledTone = await samplePortraitToneFromImage(result);
      setDraft((prev) => ({
        ...prev,
        referencePhotoUrl: result,
        skinTone: sampledTone || prev.skinTone,
      }));
      setCloudMessage({
        type: 'info',
        text: sampledTone
          ? `Reference photograph loaded & facial tone (${sampledTone}) harmonized with character traits.`
          : 'Reference photograph loaded and ready for generation.',
      });
    };
    reader.readAsDataURL(file);
  };

  // Real API call to server-side /api/avatar/generate (zero secrets in frontend!)
  const handleCloudGenerate = async () => {
    setIsGeneratingCloud(true);
    setCloudMessage(null);
    try {
      const res = await fetch('/api/avatar/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceImageBase64: uploadedPhoto,
          outfit: draft.outfit,
          hijabStyle: draft.hijabStyle,
          maskStyle: draft.maskStyle,
          expression: draft.expression,
          pose: draft.pose,
          characterNotes,
          seed: draft.auraSeed,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok && json.imageDataUrl) {
        setDraft((prev) => ({
          ...prev,
          mode: 'cloud-image',
          cloudImageUrl: json.imageDataUrl,
        }));
        setCloudMessage({
          type: 'success',
          text: `Generated anime portrait via ${json.provider.toUpperCase()} server integration!`,
        });
      } else {
        setCloudMessage({
          type: 'warning',
          text:
            json.message ||
            'Cloud image API credentials are not configured yet in server .env. You can customize and export immediately with the Studio Parametric Anime Engine.',
        });
      }
    } catch {
      setCloudMessage({
        type: 'warning',
        text: 'Could not reach /api/avatar/generate. Ensure the server is running and .env credentials are set.',
      });
    } finally {
      setIsGeneratingCloud(false);
    }
  };

  const handleRegenerateVariation = () => {
    setDraft((prev) => ({
      ...prev,
      mode: 'parametric',
      auraSeed: ((prev.auraSeed || 1) + 7) % 97 + 1,
    }));
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    const pngDataUrl = await exportSvgElementToPngDataUrl(svgRef.current, 1024);
    const link = document.createElement('a');
    link.href = pngDataUrl;
    link.download = `NEBULA_Anime_Avatar_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveAsProfileAvatar = async () => {
    let previewPng: string | undefined;
    if (svgRef.current) {
      try {
        previewPng = await exportSvgElementToPngDataUrl(svgRef.current, 512);
      } catch {
        // Optional thumbnail
      }
    }
    const label = `${draft.hijabStyle === 'none' ? 'Hair' : 'Hijab'} • ${draft.outfit.replace(/-/g, ' ')}`;
    await saveAvatarAsProfile(draft, label, previewPng);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3200);
  };

  return (
    <PageShell
      title="Anime Avatar Studio"
      description="Interactive Anime Avatar Studio with photo upload, server-side AI image API integration, optional hijab & mask styling, outfits, poses, PNG export, and profile sync."
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-lavender">
            IDENTITY SYNTHESIS LAB // AVATAR STUDIO
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
            Anime Developer Avatar Studio
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Upload a reference portrait, style optional hijab &amp; mask gear, select outfits, expressions, and poses,
            export crisp 1024px PNG artwork, and sync directly with your NEBULA profile.
          </p>
        </div>

        {/* Honest Server API Integration Badge */}
        <div className="holo-panel flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs">
          <ShieldCheck className={`h-4 w-4 ${apiStatus.configured ? 'text-emerald-400' : 'text-cosmic'}`} />
          <div>
            <div className="font-semibold text-stardust">
              {apiStatus.configured
                ? `Cloud AI Active: ${apiStatus.activeProvider}`
                : 'Cloud AI API: Integration Placeholder Ready'}
            </div>
            <div className="text-[11px] text-muted">Secrets protected server-side via /api/avatar/generate</div>
          </div>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left Sticky Live Preview & Export Stage */}
        <div className="lg:col-span-5">
          <div className="holo-panel sticky top-24 rounded-3xl p-5">
            <div className="flex items-center justify-between pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-lavender">
                Live Character Viewport
              </span>
              <span className="font-mono text-[11px] text-muted">
                SEED #{draft.auraSeed} • {draft.mode === 'cloud-image' ? 'CLOUD AI' : 'STUDIO VECTOR'}
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-borderglow/30 bg-space shadow-inner">
              <AnimeAvatarRenderer ref={svgRef} config={draft} className="w-full h-auto" />
            </div>

            {/* Studio Action Buttons */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleRegenerateVariation}
                className="btn-secondary-cosmic text-xs"
              >
                <RefreshCw className="h-3.5 w-3.5 text-lavender" />
                <span>Regenerate Aura</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPng}
                className="btn-secondary-cosmic text-xs"
              >
                <Download className="h-3.5 w-3.5 text-cosmic" />
                <span>Download PNG</span>
              </button>

              <button
                type="button"
                onClick={handleSaveAsProfileAvatar}
                className="btn-primary-cosmic col-span-2 text-sm"
              >
                {savedBanner ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Saved as Website Profile Avatar!</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save as Website Profile Avatar</span>
                  </>
                )}
              </button>
            </div>

            {/* Saved Presets Strip */}
            {data.savedAvatars.length > 0 && (
              <div className="mt-6 border-t border-borderglow/20 pt-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Saved Character Presets
                </div>
                <div className="mt-2.5 flex gap-2.5 overflow-x-auto pb-1">
                  {data.savedAvatars.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDraft({ ...item.config })}
                      title={item.label}
                      className="group shrink-0 rounded-xl border border-borderglow/25 bg-space/70 p-1.5 transition hover:border-lavender"
                    >
                      <div className="h-12 w-12 overflow-hidden rounded-lg">
                        <AnimeAvatarRenderer config={item.config} showFrame={false} className="h-full w-full" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Controls: Reference Photo Upload + Cloud API + Parametric Styling */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Reference Photograph Upload & Cloud AI Trigger */}
          <section className="holo-panel rounded-3xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lavender">
              <ImagePlus className="h-4 w-4" />
              <span>Step 1 • Reference Photograph &amp; Neural API</span>
            </div>

            <div className="mt-4 grid gap-5 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-lavender/40 bg-space/60 p-3 text-center transition hover:border-lavender hover:bg-lavender/10">
                  {uploadedPhoto ? (
                    <img
                      src={uploadedPhoto}
                      alt="Uploaded reference preview"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div className="space-y-2 p-2">
                      <Upload className="mx-auto h-7 w-7 text-lavender" />
                      <div className="text-xs font-semibold text-stardust">Upload Personal Photo</div>
                      <div className="text-[11px] text-muted">Preview portrait &amp; harmonize facial palette</div>
                    </div>
                  )}
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>

              <div className="flex flex-col justify-between sm:col-span-7">
                <div>
                  <h2 className="font-display text-lg font-bold text-stardust">
                    Cloud Photo-to-Anime API Integration
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{apiStatus.instructions}</p>

                  <label className="mt-3 block text-xs font-medium text-muted">
                    Optional Facial Feature / Art Direction Notes
                  </label>
                  <input
                    type="text"
                    value={characterNotes}
                    onChange={(e) => setCharacterNotes(e.target.value)}
                    placeholder="e.g., Warm almond eyes, subtle silver rim glasses..."
                    className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3 py-2 text-xs text-stardust focus:border-lavender focus:outline-none"
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    disabled={isGeneratingCloud}
                    onClick={handleCloudGenerate}
                    className="btn-primary-cosmic flex-1 text-xs disabled:opacity-60"
                  >
                    <CloudLightning className="h-4 w-4" />
                    <span>
                      {isGeneratingCloud ? 'Requesting /api/avatar/generate...' : 'Generate via Cloud AI API'}
                    </span>
                  </button>

                  {draft.mode === 'cloud-image' && (
                    <button
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, mode: 'parametric' }))}
                      className="btn-secondary-cosmic text-xs"
                    >
                      Switch to Parametric
                    </button>
                  )}
                </div>
              </div>
            </div>

            {cloudMessage && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs ${
                  cloudMessage.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : cloudMessage.type === 'warning'
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                      : 'border-cosmic/40 bg-cosmic/10 text-stardust'
                }`}
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{cloudMessage.text}</span>
              </div>
            )}
          </section>

          {/* 2. Optional Hijab & Mask Styling */}
          <section className="holo-panel rounded-3xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lavender">
              <Sparkles className="h-4 w-4" />
              <span>Step 2 • Optional Hijab, Hair &amp; Mask Styling</span>
            </div>

            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-stardust">Hijab Styling</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'none', label: 'None (Hair)' },
                      { id: 'chiffon-drape', label: 'Chiffon Drape' },
                      { id: 'tech-structured', label: 'Tech Structured' },
                      { id: 'silk-cyber', label: 'Silk Celestial' },
                    ] as Array<{ id: HijabStyle; label: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', hijabStyle: opt.id }))}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                        draft.hijabStyle === opt.id
                          ? 'border-lavender bg-lavender/25 text-stardust'
                          : 'border-borderglow/25 bg-space/60 text-muted hover:text-stardust'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {draft.hijabStyle !== 'none' ? (
                  <div className="mt-3">
                    <span className="text-[11px] text-muted">Hijab Fabric Tone</span>
                    <div className="mt-1.5 flex gap-2">
                      {HIJAB_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', hijabColor: hex }))}
                          aria-label={`Hijab color ${hex}`}
                          className={`h-6 w-6 rounded-full border-2 ${
                            draft.hijabColor === hex ? 'scale-110 border-white' : 'border-white/25'
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 space-y-2">
                    <span className="text-[11px] text-muted">Hair Silhouette &amp; Color</span>
                    <div className="flex gap-2">
                      {(
                        [
                          { id: 'long-wave', label: 'Long Wave' },
                          { id: 'sleek-bob', label: 'Sleek Bob' },
                          { id: 'high-ponytail', label: 'Ponytail' },
                        ] as const
                      ).map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', hairStyle: h.id }))}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] ${
                            draft.hairStyle === h.id
                              ? 'border-lavender bg-lavender/20 text-stardust'
                              : 'border-borderglow/25 text-muted'
                          }`}
                        >
                          {h.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-1">
                      {HAIR_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', hairColor: hex }))}
                          aria-label={`Hair color ${hex}`}
                          className={`h-6 w-6 rounded-full border-2 ${
                            draft.hairColor === hex ? 'scale-110 border-white' : 'border-white/25'
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-stardust">Mask &amp; Eyewear Styling</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'none', label: 'No Mask' },
                      { id: 'minimal-stealth', label: 'Stealth Mask' },
                      { id: 'cyber-respirator', label: 'Cyber Guard' },
                      { id: 'holo-visor', label: 'Holo Visor' },
                    ] as Array<{ id: MaskStyle; label: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', maskStyle: opt.id }))}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                        draft.maskStyle === opt.id
                          ? 'border-cosmic bg-cosmic/20 text-stardust'
                          : 'border-borderglow/25 bg-space/60 text-muted hover:text-stardust'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="mt-3">
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-stardust">
                    <input
                      type="checkbox"
                      checked={draft.glasses}
                      onChange={(e) => setDraft((p) => ({ ...p, mode: 'parametric', glasses: e.target.checked }))}
                      className="h-4 w-4 rounded accent-violet-500"
                    />
                    <span>Equip Semi-Rimless Smart Glasses</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Outfits, Expressions, Poses & Facial Palette */}
          <section className="holo-panel rounded-3xl p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-lavender">
              Step 3 • Outfits, Expressions, Poses &amp; Identity Palette
            </div>

            <div className="mt-4 space-y-5">
              {/* Outfits */}
              <div>
                <label className="block text-xs font-semibold text-stardust">Professional Anime Outfit</label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(
                    [
                      { id: 'ai-research-blazer', label: 'AI Research Blazer' },
                      { id: 'cybersec-tactical', label: 'Cybersec Tactical' },
                      { id: 'quantum-lab-coat', label: 'Quantum Lab Coat' },
                      { id: 'nebula-commander', label: 'Nebula Commander' },
                    ] as Array<{ id: AvatarOutfit; label: string }>
                  ).map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', outfit: o.id }))}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                        draft.outfit === o.id
                          ? 'border-lavender bg-lavender/25 text-stardust'
                          : 'border-borderglow/25 bg-space/60 text-muted hover:text-stardust'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Expressions & Poses */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stardust">Expression</label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'confident', label: 'Confident' },
                        { id: 'friendly', label: 'Friendly Warm' },
                        { id: 'analytical', label: 'Focused' },
                        { id: 'determined', label: 'Determined' },
                      ] as Array<{ id: AvatarExpression; label: string }>
                    ).map((exp) => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', expression: exp.id }))}
                        className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                          draft.expression === exp.id
                            ? 'border-lavender bg-lavender/25 text-stardust'
                            : 'border-borderglow/25 bg-space/60 text-muted hover:text-stardust'
                        }`}
                      >
                        {exp.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stardust">Character Pose</label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'three-quarter', label: '3/4 Portrait' },
                        { id: 'front-command', label: 'Front Command' },
                        { id: 'holo-gesture', label: 'Holo Node' },
                        { id: 'architect-crossed', label: 'Architect' },
                      ] as Array<{ id: AvatarPose; label: string }>
                    ).map((pose) => (
                      <button
                        key={pose.id}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', pose: pose.id }))}
                        className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                          draft.pose === pose.id
                            ? 'border-cosmic bg-cosmic/20 text-stardust'
                            : 'border-borderglow/25 bg-space/60 text-muted hover:text-stardust'
                        }`}
                      >
                        {pose.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Skin Tone & Iris Palette */}
              <div className="grid gap-5 border-t border-borderglow/15 pt-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold text-stardust">Complexion Tone</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SKIN_SWATCHES.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', skinTone: hex }))}
                        aria-label={`Skin tone ${hex}`}
                        className={`h-7 w-7 rounded-full border-2 ${
                          draft.skinTone.toLowerCase() === hex.toLowerCase()
                            ? 'scale-110 border-lavender'
                            : 'border-white/25'
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-stardust">Anime Iris Accent</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {EYE_SWATCHES.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, mode: 'parametric', eyeColor: hex }))}
                        aria-label={`Eye color ${hex}`}
                        className={`h-7 w-7 rounded-full border-2 ${
                          draft.eyeColor.toLowerCase() === hex.toLowerCase()
                            ? 'scale-110 border-white'
                            : 'border-white/25'
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
};

export default AvatarStudioPage;
