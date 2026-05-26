import { useNavigate } from "react-router";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import {
  aboutHeroBanner,
  aboutImage1,
  teamImage1,
  teamImage2,
  teamImage3,
  teamImage4,
} from "../assets/aboutimage";
import {
  contentNarrow,
  heroBannerSection,
  heroDisplay,
  heroMinHeight,
  imageAspectPortrait,
  imageAspectTall,
  imageFill,
  pageContainer,
  philosophyGrid,
  sectionTitle,
  sectionY,
  splitLayout,
  teamGrid,
} from "../styles/layout";

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <>
      <SiteHeader activeNav="about" />

      <section className={`${heroBannerSection} ${heroMinHeight} flex items-center justify-center`}>
        <img
          src={aboutHeroBanner}
          alt=""
          className={`absolute inset-0 ${imageFill}`}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#2a2622]/55 via-[#3d3630]/65 to-[#1c1916]/80"
          aria-hidden
        />
        <div className={`relative z-10 ${contentNarrow} px-4 sm:px-6 py-14 sm:py-20 md:py-24 text-center`}>
          <p className="font-['Inter',sans-serif] text-[11px] tracking-[1.8px] uppercase text-[#d4b896] mb-4 sm:mb-6">
            ABOUT US
          </p>
          <h1 className={`${heroDisplay} mb-6 sm:mb-8 text-[#faf7f2]`}>
            The Silent Language of Fine Form.
          </h1>
          <p className="font-['Inter',sans-serif] text-[14px] sm:text-[16px] text-[#e8e2d9] leading-relaxed">
            LUMIERE is the marriage of timeless craftsmanship and the subversive art of slow design
            principles.
          </p>
        </div>
      </section>

      <section className={sectionY}>
        <div className={pageContainer}>
          <div className={splitLayout}>
            <div>
              <h2 className={`${sectionTitle} mb-4 sm:mb-6`}>Our Heritage</h2>
              <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 leading-relaxed mb-4 sm:mb-6">
                In 1967, tucked inside a converted workshop in Paris's Saint-Germain district, our
                founder Adrian Moreau began a quiet revolution. Drawing on his family's century of
                artisan tradition, he sought to elevate the everyday through minimalist precision —
                where every stitch and seam was an exercise in intention.
              </p>
              <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 leading-relaxed mb-6">
                Over five decades, LUMIERE has become synonymous with enduring elegance. Our atelier
                remains dedicated to the pursuit of simplicity, crafting garments that transcend
                fleeting trends to exist in the timeless dimension of essential.
              </p>
              <button
                type="button"
                className="border border-black px-6 py-3 font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase hover:bg-black hover:text-white transition-colors"
              >
                READ MORE ABOUT
              </button>
            </div>
            <div className={imageAspectTall}>
              <img src={aboutImage1} alt="Heritage" className={imageFill} />
            </div>
          </div>
        </div>
      </section>

      <section className={`${sectionY} bg-[#f5f5f5]`}>
        <div className={pageContainer}>
          <h2 className={`${sectionTitle} mb-8 sm:mb-12`}>The Company Philosophy</h2>
          <div className={philosophyGrid}>
            <div className="bg-white p-6 sm:p-8">
              <div className="w-8 h-8 border border-black rounded-full flex items-center justify-center mb-6">
                <span className="font-['Inter',sans-serif] text-[14px]">✓</span>
              </div>
              <h3 className="font-['Playfair_Display',serif] text-[20px] sm:text-[24px] mb-4">
                Timeless Ethics
              </h3>
              <p className="font-['Inter',sans-serif] text-[13px] text-gray-600 leading-relaxed">
                We are not trend-driven. Every piece we create is designed with the understanding
                that true luxury lies not in what follows fashion, but in what transcends it. This
                is not about the moment — this is about legacy.
              </p>
            </div>
            <div className="bg-black text-white p-6 sm:p-8">
              <h3 className="font-['Playfair_Display',serif] text-[20px] sm:text-[24px] mb-4">
                Architecture in Fabric
              </h3>
              <p className="font-['Inter',sans-serif] text-[13px] text-gray-300 leading-relaxed">
                Silhouettes inspired by brutalist geometry and the fluidity of natural landscapes.
                Every seam is placed with structural intention.
              </p>
            </div>
            <div className="bg-white p-6 sm:p-8 md:col-span-2 lg:col-span-1">
              <h3 className="font-['Playfair_Display',serif] text-[20px] sm:text-[24px] mb-4">
                Slow Wardrobe
              </h3>
              <p className="font-['Inter',sans-serif] text-[13px] text-gray-600 leading-relaxed">
                There is beauty in waiting. In a world consumed by speed, we champion a slower pace.
                Each piece is made with enough care and attention that it does not need to be
                replaced, only appreciated.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionY}>
        <div className={pageContainer}>
          <div className="mb-8 sm:mb-12">
            <h2 className={`${sectionTitle} mb-3 sm:mb-4`}>The Studio.</h2>
            <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 max-w-[600px]">
              A portrait of the artisans, designers, and visionaries who bring LUMIERE to life. Meet
              the faces behind each thread.
            </p>
          </div>
          <div className={teamGrid}>
            {[
              { img: teamImage1, name: "ADRIAN MOREAU", role: "Founder & Lead" },
              { img: teamImage2, name: "ELENA ROUSSEAU", role: "Creative Director" },
              { img: teamImage3, name: "MARCUS LAURENT", role: "Master Tailor" },
              { img: teamImage4, name: "SOPHIA GRANT", role: "Lead Designer" },
            ].map((member) => (
              <div key={member.name} className="min-w-0">
                <div className={`${imageAspectPortrait} mb-4`}>
                  <img src={member.img} alt={member.name} className={imageFill} />
                </div>
                <h3 className="font-['Inter',sans-serif] text-[14px] mb-1">{member.name}</h3>
                <p className="font-['Inter',sans-serif] text-[11px] text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${sectionY} bg-black text-white`}>
        <div className={`${contentNarrow} px-4 sm:px-6 text-center`}>
          <h2 className="font-['Playfair_Display',serif] text-[32px] sm:text-[40px] lg:text-[48px] mb-4 sm:mb-6">
            Discover the Archive.
          </h2>
          <p className="font-['Inter',sans-serif] text-[14px] text-gray-300 mb-6 sm:mb-8">
            Curated pieces from decades of design. Elegance that never fades.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            EXPLORE NOW.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              type="button"
              onClick={() => navigate("/collections/mens")}
              className="bg-white text-black px-6 sm:px-8 py-4 font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase hover:bg-gray-200 transition-colors"
            >
              VIEW COLLECTION
            </button>
            <button
              type="button"
              className="border border-white text-white px-6 sm:px-8 py-4 font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase hover:bg-white hover:text-black transition-colors"
            >
              OUR BOUTIQUES
            </button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
