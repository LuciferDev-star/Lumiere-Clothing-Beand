import svgPaths from "./svg-lfj5n3xywp";
import imgTailoredOvercoat from "./02d8e32fb9a8a559715e9c4dc7893ca00dd77a8d.png";
import imgTailoredOvercoat1 from "./d3d611314da5ed3943a05b4076ca86931b998786.png";
import imgSilkShirt from "./38e66b217a578160e362a1fe9665c9188678791e.png";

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
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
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
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[25.6px]">Contact us</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#1b1c1c] text-[64px] tracking-[-1.28px] w-full">
        <p className="leading-[70.4px]">My Account</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[18px] w-full">
        <p className="leading-[28.8px]">Welcome back, Adrian. Explore your archive and track your curated selections.</p>
      </div>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full" data-name="Header Section">
      <Heading />
      <Container5 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[1.8px] w-full">
        <p className="leading-[normal]">Management</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Margin">
      <Container8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[19.725px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 19.725">
        <g id="Container">
          <path d={svgPaths.p5d5ba00} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex gap-[12px] h-[30.59px] items-end pb-[5.8px] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <Container9 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
        <p className="leading-[25.6px]">Orders</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[19.01px] relative shrink-0 w-[15.096px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.0961 19.0095">
        <g id="Container">
          <path d={svgPaths.p28d827c0} fill="var(--fill-0, #444748)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex gap-[12px] h-[25.59px] items-end pb-[0.79px] relative shrink-0 w-full" data-name="Link">
      <Container10 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] whitespace-nowrap">
        <p className="leading-[25.6px]">Addresses</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[15px] relative shrink-0 w-[19px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.9999 14.9999">
        <g id="Container">
          <path d={svgPaths.p5c6c780} fill="var(--fill-0, #444748)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex gap-[12px] h-[25.59px] items-end pb-[0.8px] relative shrink-0 w-full" data-name="Link">
      <Container11 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] whitespace-nowrap">
        <p className="leading-[25.6px]">Payment Methods</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <Margin />
        <Link5 />
        <Link6 />
        <Link7 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[12px] tracking-[1.8px] w-full">
        <p className="leading-[12px]">Settings</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Container12 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[14.615px] relative shrink-0 w-[15px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9999 14.6153">
        <g id="Container">
          <path d={svgPaths.p2969ea80} fill="var(--fill-0, #444748)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link8() {
  return (
    <div className="h-[25.59px] relative shrink-0 w-full" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-end pb-[0.79px] relative size-full">
        <Container13 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] whitespace-nowrap">
          <p className="leading-[25.6px]">Profile</p>
        </div>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[19px] relative shrink-0 w-[18.792px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7922 18.9999">
        <g id="Container">
          <path d={svgPaths.p32430b00} fill="var(--fill-0, #444748)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link9() {
  return (
    <div className="h-[25.59px] relative shrink-0 w-full" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-end pb-[0.79px] relative size-full">
        <Container14 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] whitespace-nowrap">
          <p className="leading-[25.6px]">Preferences</p>
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 size-[17px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.9999 16.9999">
        <g id="Container">
          <path d={svgPaths.p27a7c880} fill="var(--fill-0, #444748)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link10() {
  return (
    <div className="h-[25.59px] relative shrink-0 w-full" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-end pb-[0.8px] relative size-full">
        <Container15 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] whitespace-nowrap">
          <p className="leading-[25.6px]">Logout</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pt-[17px] relative size-full">
        <Margin1 />
        <Link8 />
        <Link9 />
        <Link10 />
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="relative shrink-0 w-full" data-name="Nav">
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[8px] pt-[8px] relative size-full">
        <Container7 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function AsideSidebarNavigation() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[529.22px] relative rounded-[2px] shrink-0 w-[256px]" data-name="Aside - Sidebar Navigation">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[2px]" />
      <Nav />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1b1c1c] text-[32px] w-full">
        <p className="leading-[41.6px]">Recent Orders</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[3.5px] items-start leading-[0] not-italic relative self-stretch shrink-0 text-[#444748] whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[12px] tracking-[1.8px]">
        <p className="leading-[12px]">Order #9283471</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[16px]">
        <p className="leading-[25.6px]">Placed on May 14, 2026</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#ff8340] content-stretch flex flex-col items-end px-[12px] py-[4px] relative shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#682800] text-[10px] text-right tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">IN TRANSIT</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] pb-[4px] relative shrink-0" data-name="Margin">
      <Background1 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-end relative self-stretch shrink-0" data-name="Container">
      <Margin2 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-right whitespace-nowrap">
        <p className="leading-[25.6px]">RS 1,240.00</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[53px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Paragraph />
        <Container19 />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1b1c1c] text-[10px] whitespace-nowrap">
        <p className="leading-[16px]">Confirmed</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-[#a04100] relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border-4 border-[#fbf9f9] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <Container21 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1b1c1c] text-[10px] whitespace-nowrap">
        <p className="leading-[16px]">Processed</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-[#a04100] relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border-4 border-[#fbf9f9] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <Container23 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1b1c1c] text-[10px] whitespace-nowrap">
        <p className="leading-[16px]">Shipped</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-[#a04100] relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border-4 border-[#fbf9f9] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <Container25 />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[10px] whitespace-nowrap">
        <p className="leading-[16px]">Delivered</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-[#c4c7c7] relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border-4 border-[#fbf9f9] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <Container27 />
    </div>
  );
}

function TrackingStatusBar() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tracking Status Bar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pl-[8px] pr-[8.02px] relative size-full">
        <div className="-translate-y-1/2 absolute bg-[#c4c7c7] h-px left-0 right-0 top-1/2" data-name="Horizontal Divider" />
        <div className="-translate-y-1/2 absolute bg-[#a04100] h-px left-0 right-[33.34%] top-1/2" data-name="Horizontal Divider" />
        <Container20 />
        <Container22 />
        <Container24 />
        <Container26 />
      </div>
    </div>
  );
}

function TailoredOvercoat() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Tailored Overcoat">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTailoredOvercoat} />
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#e9e8e7] content-stretch flex flex-col h-[128px] items-start justify-center overflow-clip relative shrink-0 w-[96px]" data-name="Background">
      <TailoredOvercoat />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] tracking-[1.8px] whitespace-nowrap">
        <p className="leading-[normal]">Outerwear</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black w-full">
        <p className="leading-[25.6px]">Oversized Linen Shirt</p>
      </div>
    </div>
  );
}

function Heading3Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[3px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading2 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Size: 48 | Charcoal</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[3px] relative shrink-0 w-full" data-name="Margin">
      <Container31 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[388px]" data-name="Container">
      <Container30 />
      <Heading3Margin />
      <Margin3 />
    </div>
  );
}

function Container28() {
  return (
    <div className="col-1 content-stretch flex gap-[24px] h-[128px] items-start justify-self-stretch relative row-1 shrink-0" data-name="Container">
      <Background2 />
      <Container29 />
    </div>
  );
}

function TailoredOvercoat1() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Tailored Overcoat">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTailoredOvercoat1} />
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#e9e8e7] content-stretch flex flex-col h-[128px] items-start justify-center overflow-clip relative shrink-0 w-[96px]" data-name="Background">
      <TailoredOvercoat1 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] tracking-[1.8px] whitespace-nowrap">
        <p className="leading-[normal]">Outerwear</p>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black w-full">
        <p className="leading-[normal]">Velvet Grace Blazer</p>
      </div>
    </div>
  );
}

function Heading3Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[3px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading3 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Size: 48 | Charcoal</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[3px] relative shrink-0 w-full" data-name="Margin">
      <Container35 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[388px]" data-name="Container">
      <Container34 />
      <Heading3Margin1 />
      <Margin4 />
    </div>
  );
}

function Container32() {
  return (
    <div className="col-2 content-stretch flex gap-[24px] h-[128px] items-start justify-self-stretch relative row-1 shrink-0" data-name="Container">
      <Background3 />
      <Container33 />
    </div>
  );
}

function OrderItems() {
  return (
    <div className="relative shrink-0 w-full" data-name="Order Items">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_128px] pt-[8px] relative size-full">
        <Container28 />
        <Container32 />
      </div>
    </div>
  );
}

function OrderEntry() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start pb-[49px] relative shrink-0 w-full" data-name="Order Entry 1">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-b border-solid inset-0 pointer-events-none" />
      <Container18 />
      <TrackingStatusBar />
      <OrderItems />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[3.5px] items-start leading-[0] not-italic relative self-stretch shrink-0 text-[#444748] whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[12px] tracking-[1.8px]">
        <p className="leading-[12px]">Order #9283104</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[16px]">
        <p className="leading-[25.6px]">Delivered on September 22, 2024</p>
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#efeded] content-stretch flex flex-col items-end px-[12px] py-[4px] relative shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1b1c1c] text-[10px] text-right tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">DELIVERED</p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] pb-[4px] relative shrink-0" data-name="Margin">
      <Background4 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Container">
      <Margin5 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-right whitespace-nowrap">
        <p className="leading-[25.6px]">Rs 450.00</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Paragraph1 />
        <Container37 />
      </div>
    </div>
  );
}

function SilkShirt() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Silk Shirt">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSilkShirt} />
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#e9e8e7] content-stretch flex flex-col h-[128px] items-start justify-center overflow-clip relative shrink-0 w-[96px]" data-name="Background">
      <SilkShirt />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[12px] tracking-[1.8px] whitespace-nowrap">
        <p className="leading-[12px]">Essentials</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black w-full">
        <p className="leading-[25.6px]">Luxe Knit Sweater</p>
      </div>
    </div>
  );
}

function Heading3Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[3px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading4 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[16px] w-full">
        <p className="leading-[25.6px]">Size: M | Bone White</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[3px] relative shrink-0 w-full" data-name="Margin">
      <Container41 />
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[10px] relative shrink-0 w-[9.949px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.94867 9.99995">
        <g id="Container">
          <path d={svgPaths.pe074500} fill="var(--fill-0, black)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pr-[111.15px] relative shrink-0" data-name="Button">
      <Container42 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black text-center whitespace-nowrap">
        <p className="leading-[16px]">RE-ORDER</p>
      </div>
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0" data-name="Button:margin">
      <Button3 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative self-stretch shrink-0 w-[928px]" data-name="Container">
      <Container40 />
      <Heading3Margin2 />
      <Margin6 />
      <ButtonMargin />
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Background5 />
        <Container39 />
      </div>
    </div>
  );
}

function OrderEntry1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start pb-[49px] relative shrink-0 w-full" data-name="Order Entry 2">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-b border-solid inset-0 pointer-events-none" />
      <Container36 />
      <Container38 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[48.01px] items-start pb-[16px] relative shrink-0 w-full" data-name="Container">
      <OrderEntry />
      <OrderEntry1 />
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[49px] py-[17px] relative shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-center tracking-[1.8px] whitespace-nowrap">
        <p className="leading-[12px]">VIEW ORDER ARCHIVE</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Container17 />
      <Button4 />
    </div>
  );
}

function SectionMainContentArea() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] relative shrink-0 w-[1098px]" data-name="Section - Main Content Area">
      <Container16 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[46px] items-start relative shrink-0 w-full" data-name="Container">
      <AsideSidebarNavigation />
      <SectionMainContentArea />
    </div>
  );
}

function Main() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Main">
      <div className="content-stretch flex flex-col gap-[64px] items-start max-w-[inherit] p-[20px] relative size-full">
        <HeaderSection />
        <Container6 />
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#87775d] text-[32px] tracking-[8.6px] uppercase w-full">
        <p className="leading-[25.6px]">Lumiere</p>
      </div>
    </div>
  );
}

function Container46() {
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

function Container44() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[23.105px] items-start justify-self-stretch pb-[2.4px] relative row-1 self-start shrink-0" data-name="Container">
      <Container45 />
      <Container46 />
    </div>
  );
}

function Container48() {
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

function Container47() {
  return (
    <div className="col-[6/span_2] content-stretch flex flex-col gap-[23px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <Container48 />
      <List />
    </div>
  );
}

function Container50() {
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

function Container49() {
  return (
    <div className="col-[8/span_2] content-stretch flex flex-col gap-[23px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <Container50 />
      <List1 />
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black tracking-[1.8px] w-full">
        <p className="leading-[12px]">NEWSLETTER</p>
      </div>
    </div>
  );
}

function Container54() {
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

function Input() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[13px] py-[9px] relative size-full">
          <Container54 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container55() {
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

function Button5() {
  return (
    <div className="absolute bottom-[27.27%] content-stretch flex flex-col items-center justify-center right-0 top-[27.27%]" data-name="Button">
      <Container55 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input />
      <Button5 />
    </div>
  );
}

function Container51() {
  return (
    <div className="col-[10/span_3] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch pb-[75.78px] relative row-1 self-start shrink-0" data-name="Container">
      <Container52 />
      <Container53 />
    </div>
  );
}

function Container57() {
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

function Link11() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#444748] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">PRIVACY POLICY</p>
      </div>
    </div>
  );
}

function Link12() {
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
      <Link12 />
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0" data-name="Container">
      <Link11 />
      <LinkMargin />
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container57 />
      <Container58 />
    </div>
  );
}

function Margin7() {
  return (
    <div className="col-[1/span_12] content-stretch flex flex-col items-start justify-self-stretch pt-[120px] relative row-2 self-start shrink-0" data-name="Margin">
      <Container56 />
    </div>
  );
}

function Container43() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[__144.78px_136px] max-w-[inherit] px-[80px] py-[120px] relative size-full">
        <Container44 />
        <Container47 />
        <Container49 />
        <Container51 />
        <Margin7 />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pt-px relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[#c4c7c7] border-solid border-t inset-0 pointer-events-none" />
      <Container43 />
    </div>
  );
}

export default function LumiereMyAccount() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[3.25px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(251, 249, 249) 0%, rgb(251, 249, 249) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="LUMIERE MY ACCOUNT">
      <TopNavBarShell />
      <Main />
      <Footer />
    </div>
  );
}