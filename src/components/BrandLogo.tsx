import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'header' | 'full' | 'emblem';
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
  lightBackground?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant,
  showWordmark = true,
  showTagline = false,
  className = '',
  lightBackground = false,
}) => {
  const resolvedVariant =
    variant ?? (!showWordmark ? 'emblem' : showTagline || size === 'lg' ? 'full' : 'header');

  const dimensionMap = {
    sm: {
      icon: 36,
      dividerH: 'h-6',
      saam: 'text-[20px]',
      architectH: 'h-[15px]',
      meta: 'text-[8.5px]',
      gap: 'gap-3',
    },
    md: {
      icon: 44,
      dividerH: 'h-7',
      saam: 'text-[24px]',
      architectH: 'h-[18px]',
      meta: 'text-[9px]',
      gap: 'gap-3.5',
    },
    lg: {
      icon: 60,
      dividerH: 'h-11',
      saam: 'text-[31px]',
      architectH: 'h-[23px]',
      meta: 'text-[10px]',
      gap: 'gap-4',
    },
    xl: {
      icon: 104,
      dividerH: 'h-14',
      saam: 'text-[42px]',
      architectH: 'h-[30px]',
      meta: 'text-[11px]',
      gap: 'gap-5',
    },
  };

  const current = dimensionMap[size];
  const architectImg = lightBackground
    ? '/assets/portfolio/architect-wordmark-light.png'
    : '/assets/portfolio/architect-wordmark-dark.png';

  return (
    <div className={`inline-flex items-center ${current.gap} select-none group ${className}`}>
      {/* Official Circular SAAM Architect Medallion with Gallery Margin & Hairline Ring */}
      <div
        className={`relative flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-500 ${
          lightBackground
            ? 'bg-white ring-1 ring-[#141413]/12 shadow-sm'
            : 'bg-[#FAF8F4] ring-1 ring-[#C9A84C]/35 shadow-[0_6px_24px_rgba(0,0,0,0.45)] group-hover:ring-[#C9A84C]/70'
        }`}
        style={{
          width: current.icon,
          height: current.icon,
          padding: Math.max(2, Math.round(current.icon * 0.06)),
        }}
      >
        <img
          src="/assets/portfolio/saam-logo-medallion.png"
          alt="SAAM Architect Pvt. Ltd."
          className="w-full h-full object-contain rounded-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {resolvedVariant !== 'emblem' && showWordmark && (
        <>
          {/* Fine Architectural Vertical Hairline Rule */}
          <span
            aria-hidden="true"
            className={`w-[1px] ${current.dividerH} flex-shrink-0 bg-gradient-to-b from-transparent ${
              lightBackground ? 'via-[#141413]/25' : 'via-[#C9A84C]/45'
            } to-transparent`}
          />

          {/* SAAM Editorial Serif + Authentic Custom Architect Graphic Wordmark */}
          <div className="flex flex-col justify-center leading-none">
            <div className="flex items-end gap-2.5">
              <span
                className={`font-serif font-medium uppercase tracking-[0.26em] leading-[0.86] transition-colors duration-300 ${
                  lightBackground
                    ? 'text-[#141413]'
                    : 'text-[#F7F4EF] group-hover:text-white'
                } ${current.saam}`}
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                SAAM
              </span>
              <img
                src={architectImg}
                alt="Architect"
                className={`${current.architectH} w-auto object-contain mb-[1px] transition-opacity duration-300 group-hover:opacity-100 opacity-95`}
              />
            </div>

            {resolvedVariant === 'full' && (
              <div className="mt-2.5 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-4 h-[1px] bg-[#C9A84C]/65 flex-shrink-0"
                />
                <span
                  className={`font-sans font-normal uppercase tracking-[0.28em] ${
                    lightBackground ? 'text-[#6A655D]' : 'text-[#9A948A]'
                  } ${current.meta}`}
                >
                  Pvt. Ltd. · Est. Janakpur
                </span>
              </div>
            )}

            {showTagline && (
              <span
                className={`font-serif italic text-[13px] tracking-[0.06em] mt-2 ${
                  lightBackground ? 'text-[#5A5650]' : 'text-[#C9A84C]/90'
                }`}
              >
                Designing Dreams. Building Legacies.
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};
