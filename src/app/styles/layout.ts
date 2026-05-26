/** Layout tokens — no 100vw (causes horizontal scroll with scrollbar) */

export const pageShell =
  "flex min-h-screen w-full flex-col overflow-x-clip bg-white";

/** Centered column: full width on phone, grows on larger screens */
export const pageContainer =
  "mx-auto box-border w-full min-w-0 max-w-full px-4 sm:px-5 md:max-w-2xl md:px-6 lg:max-w-4xl lg:px-8 xl:max-w-5xl 2xl:max-w-6xl";

export const contentNarrow =
  "mx-auto w-full min-w-0 max-w-full md:max-w-lg lg:max-w-xl xl:max-w-2xl";

export const sectionY = "py-10 sm:py-14 md:py-16 lg:py-20";

export const heroDisplay =
  "font-['Playfair_Display',serif] text-[28px] sm:text-[36px] md:text-[42px] lg:text-[48px] leading-tight break-words";

export const pageTitle =
  "font-['Playfair_Display',serif] text-[26px] sm:text-[32px] md:text-[36px] lg:text-[40px] break-words";

export const sectionTitle =
  "font-['Playfair_Display',serif] text-[22px] sm:text-[26px] md:text-[30px] lg:text-[36px] break-words";

export const productGrid =
  "grid w-full min-w-0 grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6 2xl:grid-cols-4 [&>*]:min-w-0";

export const productGridCollections =
  "grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6 [&>*]:min-w-0";

export const footerGrid =
  "mb-10 grid w-full min-w-0 grid-cols-1 gap-8 sm:mb-12 sm:grid-cols-2 lg:grid-cols-4 sm:gap-10";

export const splitLayout =
  "grid w-full min-w-0 grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-12";

export const philosophyGrid =
  "grid w-full min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3";

export const teamGrid =
  "grid w-full min-w-0 grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4";

export const heroBannerSection = "relative w-full overflow-hidden";

export const heroMinHeight =
  "min-h-[420px] sm:min-h-[520px] md:min-h-[580px] lg:min-h-[640px] xl:min-h-[686px]";

/** Home hero — keeps model face in frame (subject sits right of center) */
export const homeHeroImage =
  "absolute inset-0 block h-full w-full max-w-full object-cover object-[52%_42%] sm:object-[55%_40%] lg:object-[58%_38%]";

export const imageFrame = "relative w-full min-w-0 max-w-full overflow-hidden";

export const imageFill =
  "block h-full w-full max-w-full object-cover object-center";

export const imageAspectPortrait =
  "relative aspect-[3/4] w-full min-w-0 max-w-full overflow-hidden rounded";

export const imageAspectWide =
  "relative aspect-[16/10] w-full min-w-0 max-w-full overflow-hidden rounded sm:aspect-[16/9]";

export const imageAspectTall =
  "relative aspect-[4/5] w-full min-w-0 max-w-full overflow-hidden rounded sm:aspect-[3/4]";

export const cartThumbFrame =
  "relative aspect-[3/4] w-[72px] shrink-0 overflow-hidden rounded sm:w-20 md:w-24";

export const orderThumbFrame =
  "relative aspect-[5/6] w-16 shrink-0 overflow-hidden rounded sm:w-20";
