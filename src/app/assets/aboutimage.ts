/** About page images — URL imports avoid TS path issues with spaces in filenames */

export const aboutHeroBanner = new URL(
  "../../imports/LumiereAbout/About Hero banner.png",
  import.meta.url
).href;

export const aboutImage1 = new URL(  "../../imports/LumiereAbout/adb8412d4977f05c73ea5c89ac59a54bcf7ac335.png",
  import.meta.url
).href;

export const teamImage1 = new URL(
  "../../imports/LumiereAbout/T-1.png",
  import.meta.url
).href;

export const teamImage2 = new URL(
  "../../imports/LumiereAbout/T-2.png",
  import.meta.url
).href;

export const teamImage3 = new URL(
  "../../imports/LumiereAbout/T-3.png",
  import.meta.url
).href;

export const teamImage4 = new URL(
  "../../imports/LumiereAbout/T-4.png",
  import.meta.url
).href;
