import Intro from "@/components/sections/Intro";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Career from "@/components/sections/Career";

/** 메인: INTRO → ABOUT → WORK → CAREER (CONTACT는 레이아웃 하단 공통) */
export default function Home() {
  return (
    <>
      <Intro />
      <About />
      <Work />
      <Career />
    </>
  );
}
