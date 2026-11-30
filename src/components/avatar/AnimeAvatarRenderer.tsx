import React, { forwardRef } from 'react';
import type { AvatarConfig } from '../../types/portfolio';

interface AnimeAvatarRendererProps {
  config: AvatarConfig;
  className?: string;
  size?: number;
  showFrame?: boolean;
}

export async function exportSvgElementToPngDataUrl(svgEl: SVGSVGElement, resolution = 1024): Promise<string> {
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgEl);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = resolution;
      canvas.height = resolution;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas 2D context unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0, resolution, resolution);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to rasterize SVG avatar'));
    };
    img.src = url;
  });
}

export const AnimeAvatarRenderer = forwardRef<SVGSVGElement, AnimeAvatarRendererProps>(
  ({ config, className = '', showFrame = true }, ref) => {
    // If cloud-generated image mode is selected and present, wrap inside matching SVG frame so PNG export & UI work uniformly
    if (config.mode === 'cloud-image' && config.cloudImageUrl) {
      return (
        <svg
          ref={ref}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          className={`select-none ${className}`}
          role="img"
          aria-label="NEBULA Anime Developer Avatar"
        >
          <defs>
            <clipPath id="cloudAvatarClip">
              <rect x="16" y="16" width="480" height="480" rx="44" />
            </clipPath>
            <linearGradient id="cloudBorder" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="50%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#E7E4F4" />
            </linearGradient>
          </defs>
          <rect width="512" height="512" rx="48" fill="#090B20" />
          <image
            href={config.cloudImageUrl}
            x="16"
            y="16"
            width="480"
            height="480"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#cloudAvatarClip)"
          />
          {showFrame && (
            <rect
              x="16"
              y="16"
              width="480"
              height="480"
              rx="44"
              fill="none"
              stroke="url(#cloudBorder)"
              strokeWidth="3"
            />
          )}
        </svg>
      );
    }

    const seed = config.auraSeed || 1;
    const poseOffset =
      config.pose === 'three-quarter'
        ? { tx: -4, rot: -2.2 }
        : config.pose === 'holo-gesture'
          ? { tx: -6, rot: 1.8 }
          : config.pose === 'architect-crossed'
            ? { tx: 0, rot: -1 }
            : { tx: 0, rot: 0 };

    const outfitPalette = {
      'ai-research-blazer': { primary: '#17193B', secondary: '#2E1B5B', trim: '#A78BFA', inner: '#E7E4F4' },
      'cybersec-tactical': { primary: '#0F172A', secondary: '#1E293B', trim: '#38BDF8', inner: '#94A3B8' },
      'quantum-lab-coat': { primary: '#E8EAF6', secondary: '#C5CAE9', trim: '#7C3AED', inner: '#1E1B4B' },
      'nebula-commander': { primary: '#20113D', secondary: '#3B1D6E', trim: '#60A5FA', inner: '#DDD6FE' },
    }[config.outfit];

    // Subtle skin shadow calculation
    const skinBase = config.skinTone || '#F2C6B2';
    const hijabColor = config.hijabColor || '#2B1954';
    const hairColor = config.hairColor || '#1C1635';
    const eyeColor = config.eyeColor || '#7C3AED';

    // Star coordinates deterministic from auraSeed
    const stars = Array.from({ length: 14 }, (_, i) => {
      const angle = ((i * 53 + seed * 19) % 360) * (Math.PI / 180);
      const radius = 165 + ((i * 29 + seed * 11) % 68);
      return {
        cx: 256 + Math.cos(angle) * radius,
        cy: 242 + Math.sin(angle) * radius * 0.9,
        r: (i % 3) + 1.4,
      };
    });

    const uid = `av-${seed}-${config.outfit}-${config.hijabStyle}`;

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        className={`select-none ${className}`}
        role="img"
        aria-label="NEBULA Anime Developer Avatar"
      >
        <defs>
          <radialGradient id={`${uid}-bg`} cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor={ seed % 2 === 0 ? '#2D1B5E' : '#1E2559' } />
            <stop offset="58%" stopColor="#121033" />
            <stop offset="100%" stopColor="#090B20" />
          </radialGradient>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="44%" r="44%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#090B20" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#E7E4F4" />
          </linearGradient>
          <linearGradient id={`${uid}-iris`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="48%" stopColor={eyeColor} />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
          <linearGradient id={`${uid}-suit`} x1="120" y1="320" x2="392" y2="512" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={outfitPalette.primary} />
            <stop offset="100%" stopColor={outfitPalette.secondary} />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <rect x="12" y="12" width="488" height="488" rx="44" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${uid}-clip)`}>
          {/* Deep Space Backdrop */}
          <rect width="512" height="512" fill={`url(#${uid}-bg)`} />
          <circle cx="256" cy="224" r="215" fill={`url(#${uid}-halo)`} />

          {/* Orbital Geometry Rings */}
          <circle
            cx="256"
            cy="236"
            r="176"
            fill="none"
            stroke={`url(#${uid}-ring)`}
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
          <ellipse
            cx="256"
            cy="242"
            rx="208"
            ry="66"
            transform={`rotate(${-18 + (seed % 12)} 256 242)`}
            fill="none"
            stroke="#60A5FA"
            strokeOpacity="0.24"
            strokeWidth="1.6"
          />

          {/* Twinkling Starfield */}
          {stars.map((s, idx) => (
            <circle
              key={idx}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill={idx % 2 === 0 ? '#E7E4F4' : '#A78BFA'}
              opacity={0.55 + (idx % 4) * 0.1}
            />
          ))}

          {/* Character Group with Pose Transform */}
          <g transform={`translate(${poseOffset.tx}, 8) rotate(${poseOffset.rot} 256 320)`}>
            {/* Back Hair Layer (only when Hijab is 'none') */}
            {config.hijabStyle === 'none' && (
              <g>
                {config.hairStyle === 'long-wave' && (
                  <path
                    d="M150 185 C132 265, 136 365, 158 438 C192 452, 320 452, 354 438 C376 365, 380 265, 362 185 Z"
                    fill={hairColor}
                  />
                )}
                {config.hairStyle === 'sleek-bob' && (
                  <path
                    d="M156 185 C144 242, 148 308, 174 334 C216 346, 296 346, 338 334 C364 308, 368 242, 356 185 Z"
                    fill={hairColor}
                  />
                )}
                {config.hairStyle === 'high-ponytail' && (
                  <>
                    <path
                      d="M312 132 C372 128, 404 195, 386 296 C372 268, 352 246, 336 225 Z"
                      fill={hairColor}
                    />
                    <path d="M164 185 C154 238, 158 292, 178 318 L334 318 C354 292, 358 238, 348 185 Z" fill={hairColor} />
                  </>
                )}
              </g>
            )}

            {/* Hijab Back Drape Layer */}
            {config.hijabStyle !== 'none' && (
              <path
                d="M154 182 C138 252, 142 332, 162 382 L350 382 C370 332, 374 252, 358 182 C338 112, 174 112, 154 182 Z"
                fill={hijabColor}
              />
            )}

            {/* Neck & Soft Cel Shadow */}
            <path d="M230 296 L230 356 L282 356 L282 296 Z" fill={skinBase} />
            <path d="M230 302 C244 322, 268 322, 282 308 L282 330 C264 336, 244 334, 230 324 Z" fill="#000000" opacity="0.14" />

            {/* Outfit Torso & Shoulders */}
            <g>
              {/* Base Shoulders */}
              <path
                d="M114 498 C122 404, 162 358, 218 346 L294 346 C350 358, 390 404, 398 498 Z"
                fill={`url(#${uid}-suit)`}
                stroke={outfitPalette.trim}
                strokeWidth="2"
              />
              {/* Inner Collar / Top */}
              <path d="M214 346 L256 426 L298 346 Z" fill={outfitPalette.inner} />
              {/* Lapel & Sci-Fi Seam Lines */}
              <path
                d="M214 346 L192 402 L244 438 L256 426 Z"
                fill={outfitPalette.secondary}
                stroke={outfitPalette.trim}
                strokeWidth="1.5"
              />
              <path
                d="M298 346 L320 402 L268 438 L256 426 Z"
                fill={outfitPalette.secondary}
                stroke={outfitPalette.trim}
                strokeWidth="1.5"
              />
              {/* Glowing Core Emblem */}
              <polygon
                points="256,412 268,428 256,444 244,428"
                fill={outfitPalette.trim}
                stroke="#E7E4F4"
                strokeWidth="1.4"
              />
              {/* Architect Crossed Arms Visual Detail */}
              {config.pose === 'architect-crossed' && (
                <path
                  d="M158 468 C202 442, 310 442, 354 468 L364 504 L148 504 Z"
                  fill={outfitPalette.secondary}
                  stroke={outfitPalette.trim}
                  strokeWidth="1.6"
                />
              )}
            </g>

            {/* Hijab Chest Wrap Overlay (if Hijab enabled) */}
            {config.hijabStyle === 'chiffon-drape' && (
              <path
                d="M174 282 C176 346, 216 392, 266 396 C312 398, 344 358, 346 286 C318 326, 282 342, 246 340 C212 338, 190 316, 174 282 Z"
                fill={hijabColor}
                stroke="#A78BFA"
                strokeOpacity="0.45"
                strokeWidth="1.6"
              />
            )}
            {config.hijabStyle === 'tech-structured' && (
              <path
                d="M184 288 L216 376 L296 376 L328 288 C298 322, 214 322, 184 288 Z"
                fill={hijabColor}
                stroke="#60A5FA"
                strokeWidth="2"
              />
            )}
            {config.hijabStyle === 'silk-cyber' && (
              <>
                <path
                  d="M170 282 C178 358, 224 402, 288 406 C332 408, 352 368, 346 288 C312 330, 216 332, 170 282 Z"
                  fill={hijabColor}
                  stroke="#E7E4F4"
                  strokeOpacity="0.55"
                  strokeWidth="1.8"
                />
                <circle cx="312" cy="348" r="6" fill="#A78BFA" stroke="#E7E4F4" strokeWidth="1.5" />
              </>
            )}

            {/* Ears (when Hijab is 'none') */}
            {config.hijabStyle === 'none' && (
              <>
                <ellipse cx="182" cy="238" rx="10" ry="18" fill={skinBase} />
                <ellipse cx="330" cy="238" rx="10" ry="18" fill={skinBase} />
                <circle cx="182" cy="254" r="3.2" fill="#A78BFA" />
                <circle cx="330" cy="254" r="3.2" fill="#A78BFA" />
              </>
            )}

            {/* Anime Head / Facial Contour */}
            <path
              d="M184 186 C182 246, 198 288, 256 308 C314 288, 330 246, 328 186 C326 134, 294 114, 256 114 C218 114, 186 134, 184 186 Z"
              fill={skinBase}
            />

            {/* Soft Anime Cheek Blush */}
            <ellipse cx="208" cy="248" rx="15" ry="7" fill="#F472B6" opacity="0.22" />
            <ellipse cx="304" cy="248" rx="15" ry="7" fill="#F472B6" opacity="0.22" />

            {/* Expressive Anime Eyes */}
            <g>
              {/* Left Eye */}
              <g transform="translate(216, 222)">
                <ellipse cx="0" cy="0" rx="18" ry="15" fill="#FFFFFF" />
                <ellipse cx="1" cy="1" rx="12.5" ry="13.5" fill={`url(#${uid}-iris)`} />
                <ellipse cx="1" cy="2" rx="6" ry="7" fill="#0F0B28" />
                <circle cx="-4" cy="-5" r="4.2" fill="#FFFFFF" />
                <circle cx="5" cy="5" r="2.1" fill="#E0E7FF" />
                <path
                  d="M-20 -4 C-12 -17, 12 -17, 20 -3"
                  fill="none"
                  stroke="#16102C"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path d="M-19 -5 L-24 -10" stroke="#16102C" strokeWidth="2.6" strokeLinecap="round" />
              </g>

              {/* Right Eye */}
              <g transform="translate(296, 222)">
                <ellipse cx="0" cy="0" rx="18" ry="15" fill="#FFFFFF" />
                <ellipse cx="-1" cy="1" rx="12.5" ry="13.5" fill={`url(#${uid}-iris)`} />
                <ellipse cx="-1" cy="2" rx="6" ry="7" fill="#0F0B28" />
                <circle cx="-5" cy="-5" r="4.2" fill="#FFFFFF" />
                <circle cx="4" cy="5" r="2.1" fill="#E0E7FF" />
                <path
                  d="M-20 -3 C-12 -17, 12 -17, 20 -4"
                  fill="none"
                  stroke="#16102C"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path d="M19 -5 L24 -10" stroke="#16102C" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            </g>

            {/* Eyebrows (Expression-Driven) */}
            {config.expression === 'confident' && (
              <>
                <path d="M196 196 Q216 188 234 195" fill="none" stroke="#22173B" strokeWidth="3" strokeLinecap="round" />
                <path d="M278 194 Q296 186 316 195" fill="none" stroke="#22173B" strokeWidth="3" strokeLinecap="round" />
              </>
            )}
            {config.expression === 'friendly' && (
              <>
                <path d="M196 194 Q216 185 234 193" fill="none" stroke="#22173B" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M278 193 Q296 185 316 194" fill="none" stroke="#22173B" strokeWidth="2.8" strokeLinecap="round" />
              </>
            )}
            {config.expression === 'analytical' && (
              <>
                <path d="M196 196 L234 196" fill="none" stroke="#22173B" strokeWidth="3" strokeLinecap="round" />
                <path d="M278 196 L316 194" fill="none" stroke="#22173B" strokeWidth="3" strokeLinecap="round" />
              </>
            )}
            {config.expression === 'determined' && (
              <>
                <path d="M196 193 L235 199" fill="none" stroke="#22173B" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M316 193 L277 199" fill="none" stroke="#22173B" strokeWidth="3.2" strokeLinecap="round" />
              </>
            )}

            {/* Delicate Anime Nose & Mouth (Visible when no lower mask) */}
            <path d="M255 242 L252 252 L257 254" fill="none" stroke="#B67B68" strokeWidth="2" strokeLinecap="round" />

            {config.maskStyle === 'none' && (
              <g>
                {config.expression === 'confident' && (
                  <path
                    d="M242 272 Q256 281 272 270"
                    fill="none"
                    stroke="#A6535A"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                )}
                {config.expression === 'friendly' && (
                  <path
                    d="M240 270 Q256 286 272 270 Z"
                    fill="#E07A8C"
                    stroke="#9D4452"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                )}
                {config.expression === 'analytical' && (
                  <path d="M245 273 Q256 275 267 273" fill="none" stroke="#A6535A" strokeWidth="2.5" strokeLinecap="round" />
                )}
                {config.expression === 'determined' && (
                  <path d="M243 274 Q256 270 269 273" fill="none" stroke="#A6535A" strokeWidth="2.8" strokeLinecap="round" />
                )}
              </g>
            )}

            {/* Optional Glasses */}
            {config.glasses && (
              <g stroke="#C4B5FD" strokeWidth="2.2" fill="#60A5FA" fillOpacity="0.08">
                <rect x="191" y="206" width="48" height="32" rx="10" />
                <rect x="273" y="206" width="48" height="32" rx="10" />
                <path d="M239 220 Q256 215 273 220" fill="none" />
              </g>
            )}

            {/* Optional Face Mask Styles */}
            {config.maskStyle === 'minimal-stealth' && (
              <g>
                <path
                  d="M194 244 Q256 236 318 244 C314 282, 288 304, 256 310 C224 304, 198 282, 194 244 Z"
                  fill="#13162E"
                  stroke="#A78BFA"
                  strokeWidth="1.8"
                />
                <path d="M256 242 L256 308" stroke="#A78BFA" strokeOpacity="0.35" strokeWidth="1.4" />
              </g>
            )}
            {config.maskStyle === 'cyber-respirator' && (
              <g>
                <path
                  d="M192 244 Q256 234 320 244 C315 285, 290 306, 256 312 C222 306, 197 285, 192 244 Z"
                  fill="#0F172A"
                  stroke="#38BDF8"
                  strokeWidth="2"
                />
                <polygon points="222,268 238,260 238,286 222,282" fill="#38BDF8" fillOpacity="0.45" />
                <polygon points="290,268 274,260 274,286 290,282" fill="#38BDF8" fillOpacity="0.45" />
                <line x1="244" y1="274" x2="268" y2="274" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}
            {config.maskStyle === 'holo-visor' && (
              <g>
                <path
                  d="M188 242 Q256 228 324 242 C318 286, 292 306, 256 311 C220 306, 194 286, 188 242 Z"
                  fill="#2E1065"
                  fillOpacity="0.82"
                  stroke="#E879F9"
                  strokeWidth="2"
                />
                <path
                  d="M206 266 L236 266 L246 258 L266 274 L276 266 L306 266"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Front Hair Bangs OR Hijab Face Frame */}
            {config.hijabStyle === 'none' ? (
              <g>
                <path
                  d="M174 196 C172 132, 212 102, 256 102 C300 102, 340 132, 338 196 C324 162, 304 148, 286 178 C276 150, 260 144, 246 178 C230 150, 204 156, 174 196 Z"
                  fill={hairColor}
                />
                {/* Anime Hair Specular Highlight Band */}
                <path
                  d="M204 146 Q256 132 308 146"
                  fill="none"
                  stroke="#A78BFA"
                  strokeOpacity="0.38"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                {/* Inner Underscarf Cap */}
                <path
                  d="M184 182 C198 134, 314 134, 328 182 C302 156, 210 156, 184 182 Z"
                  fill="#120E29"
                />
                {/* Outer Hijab Crown Frame */}
                <path
                  d="M160 218 C156 128, 202 96, 256 96 C310 96, 356 128, 352 218 C344 268, 326 298, 294 312 C320 282, 330 242, 326 178 C310 144, 202 144, 186 178 C182 242, 192 282, 218 312 C186 298, 168 268, 160 218 Z"
                  fill={hijabColor}
                  stroke="#A78BFA"
                  strokeOpacity="0.5"
                  strokeWidth="1.8"
                />
              </g>
            )}

            {/* Pose Hologram Floating Orb (when pose === 'holo-gesture') */}
            {config.pose === 'holo-gesture' && (
              <g transform="translate(376, 362)">
                <circle cx="0" cy="0" r="36" fill="#60A5FA" fillOpacity="0.14" stroke="#60A5FA" strokeDasharray="4 4" />
                <polygon points="0,-20 18,10 -18,10" fill="none" stroke="#A78BFA" strokeWidth="2" />
                <circle cx="0" cy="-2" r="5" fill="#E7E4F4" />
              </g>
            )}
          </g>

          {/* Subtle Holographic Scanline Vignette */}
          {showFrame && (
            <>
              <rect
                x="12"
                y="12"
                width="488"
                height="488"
                rx="44"
                fill="none"
                stroke={`url(#${uid}-ring)`}
                strokeOpacity="0.55"
                strokeWidth="2.5"
              />
              <path d="M36 58 L36 36 L58 36" fill="none" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M476 58 L476 36 L454 36" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M36 454 L36 476 L58 476" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M476 454 L476 476 L454 476" fill="none" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}
        </g>
      </svg>
    );
  }
);

AnimeAvatarRenderer.displayName = 'AnimeAvatarRenderer';
