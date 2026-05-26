import svgPaths from "./svg-rfog1koc06";

function Link() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[25.6px]">Home</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[25.6px]">COLLECTIONS</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[25.6px]">my account</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[25.6px]">about us</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[25.6px]">contact us</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-[649px]" data-name="Container">
      <Link />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[131px]">
        <Link1 />
      </div>
      <Link2 />
      <Link3 />
      <Link4 />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p8a35e00} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <Container2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[18.35px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18.35">
        <g id="Container">
          <path d={svgPaths.p279a9400} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <Container3 />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p3faf9100} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-[#a04100] content-stretch flex items-center justify-center pb-px right-[-4.01px] rounded-[9999px] size-[16px] top-[-4px]" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black text-center whitespace-nowrap">
        <p className="leading-[15px]">2</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <Container4 />
      <Background />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-end relative shrink-0" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function TopNavBarShell() {
  return (
    <div className="content-stretch flex items-center justify-between px-[20px] py-[10px] relative shrink-0 w-[1440px]" data-name="TopNavBar Shell">
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#87775d] text-[16px] tracking-[8.6px] uppercase whitespace-nowrap">
        <p className="leading-[25.6px]">Lumiere</p>
      </div>
      <Container />
      <Container1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0 w-[1400px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[64px] text-black tracking-[-1.28px] whitespace-nowrap">
          <p className="leading-[70.4px]">Contact Us</p>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="max-w-[672px] relative shrink-0 w-[672px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] pb-[0.69px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[18px] whitespace-nowrap">
          <p className="leading-[28.8px] mb-0">We are here to assist with your inquiries, from styling advice to bespoke</p>
          <p className="leading-[28.8px]">orders. Reach out to our concierge or visit one of our flagship boutiques.</p>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start pb-[21px] pt-[20px] relative shrink-0 w-full" data-name="Hero Section">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-b border-solid inset-0 pointer-events-none" />
      <Heading />
      <Container5 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">SEND AN INQUIRY</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">FIRST NAME</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[normal]">Alexander</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[11px] pt-[10px] relative rounded-[inherit] size-full">
        <Container8 />
      </div>
      <div aria-hidden="true" className="absolute border-[#747878] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container7() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <Label />
      <Input />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">LAST NAME</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[normal]">Voss</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[11px] pt-[10px] relative rounded-[inherit] size-full">
        <Container10 />
      </div>
      <div aria-hidden="true" className="absolute border-[#747878] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container9() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <Label1 />
      <Input1 />
    </div>
  );
}

function Container6() {
  return (
    <div className="gap-x-[48px] gap-y-[48px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_61px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container9 />
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">EMAIL ADDRESS</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[normal]">alexander@example.com</p>
        </div>
      </div>
    </div>
  );
}

function Input2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[11px] pt-[10px] relative rounded-[inherit] size-full">
        <Container12 />
      </div>
      <div aria-hidden="true" className="absolute border-[#747878] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Label2 />
      <Input2 />
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">SUBJECT</p>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="image">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="image">
          <path d="M7.2 9.6L12 14.4L16.8 9.6" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function ImageClip() {
  return (
    <div className="absolute inset-[0_-0.33px_0_0]" data-name="image clip">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip pb-[9px] pl-[611.33px] pr-[8px] pt-[8px] relative rounded-[inherit] size-full">
        <Image />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1b1c1c] text-[16px] w-full">
          <p className="leading-[24px]">Product Inquiry</p>
        </div>
      </div>
    </div>
  );
}

function Options() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[9px] pt-[8px] relative shrink-0 w-full" data-name="Options">
      <div aria-hidden="true" className="absolute border-[#747878] border-b border-solid inset-0 pointer-events-none" />
      <ImageClip />
      <Container14 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Label3 />
      <Options />
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">MESSAGE</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[16px] w-full">
          <p className="leading-[24px]">How can we assist you today?</p>
        </div>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="relative shrink-0 w-full" data-name="Textarea">
      <div className="content-stretch flex items-start justify-center overflow-auto pb-[81px] pt-[8px] relative size-full">
        <Container16 />
      </div>
      <div aria-hidden="true" className="absolute border-[#747878] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Label4 />
      <Textarea />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-black content-stretch flex items-center justify-center px-[28px] py-[20px] relative shrink-0" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[1.8px] whitespace-nowrap">
        <p className="leading-[normal]">SEND MESSAGE</p>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-name="Form">
      <Container6 />
      <Container11 />
      <Container13 />
      <Container15 />
      <Button3 />
    </div>
  );
}

function ContactForm() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[48px] items-start min-w-px pb-[16px] relative" data-name="Contact Form">
      <Heading1 />
      <Form />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">GLOBAL CONCIERGE</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[24px] text-black w-full">
        <p className="leading-[33.6px]">+91 9314676523</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px] mb-0">Available Monday—Friday</p>
        <p className="leading-[25.6px]">9:00 AM to 6:00 PM EST</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black w-full">
        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[25.6px] underline">concierge@elysre.com</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[14.8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container19 />
      <Container20 />
      <Link5 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[23px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Container18 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">PRESS INQUIRIES</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px] mb-0">For media and PR requests, please contact our</p>
        <p className="leading-[25.6px]">global press office.</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black w-full">
        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[25.6px] underline">press@elysre.com</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Link6 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col gap-[22.795px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading3 />
      <Container22 />
    </div>
  );
}

function ConciergeInfo() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-start pb-[2px] relative shrink-0 w-[605px]" data-name="Concierge Info">
      <Container17 />
      <Container21 />
    </div>
  );
}

function SectionFormCustomerServiceGrid() {
  return (
    <div className="content-stretch flex gap-[20px] items-start max-w-[1440px] relative shrink-0 w-[1372px]" data-name="Section - Form & Customer Service Grid">
      <ContactForm />
      <ConciergeInfo />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[12px] text-center tracking-[1.8px] whitespace-nowrap">
        <p className="leading-[12px]">FREQUENTLY ASKED QUESTIONS</p>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[33.59px] relative shrink-0 w-[318.59px]" data-name="Heading 3">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Playfair_Display:Medium',sans-serif] font-medium justify-center leading-[0] left-0 text-[24px] text-black top-[16px] whitespace-nowrap">
        <p className="leading-[33.6px]">What is your shipping policy?</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9999 12.9999">
        <g id="Container">
          <path d={svgPaths.p35ed3d80} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Heading5 />
        <Container25 />
      </div>
    </div>
  );
}

function Faq() {
  return (
    <div className="relative shrink-0 w-full" data-name="FAQ 1">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[49px] pt-[32px] relative size-full">
        <Container24 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[33.59px] relative shrink-0 w-[290.92px]" data-name="Heading 3">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Playfair_Display:Medium',sans-serif] font-medium justify-center leading-[0] left-0 text-[24px] text-black top-[16px] whitespace-nowrap">
        <p className="leading-[33.6px]">How do I process a return?</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9999 12.9999">
        <g id="Container">
          <path d={svgPaths.p35ed3d80} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Heading6 />
        <Container27 />
      </div>
    </div>
  );
}

function Faq1() {
  return (
    <div className="relative shrink-0 w-full" data-name="FAQ 2">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[49px] pt-[32px] relative size-full">
        <Container26 />
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[33.59px] relative shrink-0 w-[337.47px]" data-name="Heading 3">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Playfair_Display:Medium',sans-serif] font-medium justify-center leading-[0] left-0 text-[24px] text-black top-[16px] whitespace-nowrap">
        <p className="leading-[33.6px]">Do you offer bespoke tailoring?</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9999 12.9999">
        <g id="Container">
          <path d={svgPaths.p35ed3d80} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Heading7 />
        <Container29 />
      </div>
    </div>
  );
}

function Faq2() {
  return (
    <div className="relative shrink-0 w-full" data-name="FAQ 3">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[49px] pt-[32px] relative size-full">
        <Container28 />
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[33.59px] relative shrink-0 w-[286.22px]" data-name="Heading 3">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Playfair_Display:Medium',sans-serif] font-medium justify-center leading-[0] left-0 text-[24px] text-black top-[16px] whitespace-nowrap">
        <p className="leading-[33.6px]">How can I track my order?</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9999 12.9999">
        <g id="Container">
          <path d={svgPaths.p35ed3d80} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Heading8 />
        <Container31 />
      </div>
    </div>
  );
}

function Faq3() {
  return (
    <div className="relative shrink-0 w-full" data-name="FAQ 4">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[49px] pt-[32px] relative size-full">
        <Container30 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col items-start pt-px relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-solid border-t inset-0 pointer-events-none" />
      <Faq />
      <Faq1 />
      <Faq2 />
      <Faq3 />
    </div>
  );
}

function SectionFaqAccordion() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-name="Section - FAQ Accordion">
      <Heading4 />
      <HorizontalBorder />
    </div>
  );
}

function Main() {
  return (
    <div className="relative shrink-0 w-full" data-name="Main">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[20px] relative size-full">
          <HeroSection />
          <SectionFormCustomerServiceGrid />
          <SectionFaqAccordion />
        </div>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#87775d] text-[32px] tracking-[8.6px] uppercase w-full">
        <p className="leading-[25.6px]">Lumiere</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[320px] pb-[0.685px] relative shrink-0 w-[320px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] whitespace-nowrap">
        <p className="leading-[25.6px] mb-0">A digital gallery and archive dedicated to</p>
        <p className="leading-[25.6px] mb-0">the pursuit of minimalist luxury and</p>
        <p className="leading-[25.6px]">sustainable craftsmanship.</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[23.105px] items-start justify-self-stretch pb-[2.4px] relative row-1 self-start shrink-0" data-name="Container">
      <Container34 />
      <Container35 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black tracking-[1.8px] w-full">
        <p className="leading-[12px]">EXPLORE</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Collections</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Essays</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Boutiques</p>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full" data-name="List">
      <Item />
      <Item1 />
      <Item2 />
    </div>
  );
}

function Container36() {
  return (
    <div className="col-[6/span_2] content-stretch flex flex-col gap-[23px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <Container37 />
      <List />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black tracking-[1.8px] w-full">
        <p className="leading-[12px]">SUPPORT</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Sustainability</p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">{`Shipping & Returns`}</p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Contact</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full" data-name="List">
      <Item3 />
      <Item4 />
      <Item5 />
    </div>
  );
}

function Container38() {
  return (
    <div className="col-[8/span_2] content-stretch flex flex-col gap-[23px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <Container39 />
      <List1 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black tracking-[1.8px] w-full">
        <p className="leading-[12px]">NEWSLETTER</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[1.8px] w-full">
          <p className="leading-[normal]">EMAIL ADDRESS</p>
        </div>
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[13px] py-[9px] relative size-full">
          <Container43 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container44() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9999 14.9999">
        <g id="Container">
          <path d={svgPaths.p19722680} fill="var(--fill-0, #1B1C1C)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bottom-[27.27%] content-stretch flex flex-col items-center justify-center right-0 top-[27.27%]" data-name="Button">
      <Container44 />
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input3 />
      <Button4 />
    </div>
  );
}

function Container40() {
  return (
    <div className="col-[10/span_3] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch pb-[75.78px] relative row-1 self-start shrink-0" data-name="Container">
      <Container41 />
      <Container42 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p>
          <span className="leading-[16px]">{`© 2024 `}</span>
          <span className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic">Lumiere</span>
          <span className="leading-[16px]">{` ARCHIVE. ALL RIGHTS RESERVED.`}</span>
        </p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">PRIVACY POLICY</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">TERMS OF SERVICE</p>
      </div>
    </div>
  );
}

function LinkMargin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pl-[32px] relative self-stretch shrink-0" data-name="Link:margin">
      <Link8 />
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0" data-name="Container">
      <Link7 />
      <LinkMargin />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container46 />
      <Container47 />
    </div>
  );
}

function Margin() {
  return (
    <div className="col-[1/span_12] content-stretch flex flex-col items-start justify-self-stretch pt-[120px] relative row-2 self-start shrink-0" data-name="Margin">
      <Container45 />
    </div>
  );
}

function Container32() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[__144.78px_136px] max-w-[inherit] px-[80px] py-[120px] relative size-full">
        <Container33 />
        <Container36 />
        <Container38 />
        <Container40 />
        <Margin />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pt-px relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-solid border-t inset-0 pointer-events-none" />
      <Container32 />
    </div>
  );
}

export default function LumiereContact() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(251, 249, 249) 0%, rgb(251, 249, 249) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="LUMIERE CONTACT">
      <TopNavBarShell />
      <Main />
      <Footer />
    </div>
  );
}