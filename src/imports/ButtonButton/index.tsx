import svgPaths from "./svg-yfrcug2xuk";

function Layer() {
  return <div className="absolute inset-0 rounded-[1000px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02),-1.25px_0px_0px_-0.75px_#bababa,1.25px_0px_0px_-0.75px_#bababa,0px_0px_0px_0.5px_#e8e8e8]" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0.21) 0%, rgba(0, 0, 0, 0.21) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Layer 0" />;
}

function Layer1() {
  return (
    <div className="absolute inset-0 pointer-events-none rounded-[1000px]" data-name="Layer 1">
      <div aria-hidden className="absolute inset-0 rounded-[1000px]">
        <div className="absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]" />
        <div className="absolute bg-[rgba(248,248,248,0.05)] inset-0 mix-blend-luminosity rounded-[1000px]" />
      </div>
      <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_-4px_3px_0px_rgba(255,255,255,0.76),inset_0px_1px_0.5px_0px_white]" />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute backdrop-blur-[3px] h-[40px] left-0 right-0 top-0" data-name="Background">
      <Layer />
      <Layer1 />
    </div>
  );
}

function Ratio() {
  return (
    <div className="h-full relative w-[70.711px]" data-name="Ratio">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.7279 18">
        <g id="Ratio">
          <g id="Ratio_2" />
        </g>
      </svg>
    </div>
  );
}

function LeadingIcon() {
  return (
    <div className="h-full relative shrink-0" data-name="Leading Icon">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[2px] relative size-full">
          <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Leading Icon">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px relative" data-name="Name=message, Fill=False">
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-clip relative" data-name="Ratio">
                <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[100px]">
                  <div className="flex-none h-full rotate-[-19.47deg]">
                    <Ratio />
                  </div>
                </div>
              </div>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                <g id="Shape">
                  <g id="Normal">
                    <path d={svgPaths.p1dc68380} fill="#FF2F00" />
                    <path d={svgPaths.p318b2500} fill="#FF2F00" />
                    <path clipRule="evenodd" d={svgPaths.p24620b80} fill="#FF2F00" fillRule="evenodd" />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex gap-[5px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="flex flex-row items-center self-stretch">
        <LeadingIcon />
      </div>
      <p className="[word-break:break-word] font-['Pretendard_JP:Medium',sans-serif] leading-[22px] not-italic relative shrink-0 text-[15px] text-[rgba(46,47,51,0.88)] whitespace-nowrap" style={{ fontFeatureSettings: '"ss10"' }}>
        Get in touch
      </p>
    </div>
  );
}

function Wrapper() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Wrapper">
      <Content />
    </div>
  );
}

function Interaction() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="Interaction">
      <div className="absolute bg-[#171719] inset-0 opacity-0" data-name="Interaction" />
    </div>
  );
}

export default function ButtonButton() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center px-[20px] py-[9px] relative rounded-[10px] size-full" data-name="Button/Button">
      <Background />
      <Wrapper />
      <Interaction />
    </div>
  );
}