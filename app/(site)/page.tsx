import { CharactersChapter } from "@/components/home/characters-chapter";
import { Epilogue } from "@/components/home/epilogue";
import {
  ContentsStrip,
  EveryoneBand,
  WordMarquee,
} from "@/components/home/extras";
import { FindingFable } from "@/components/home/finding-fable";
import { FrontDoor } from "@/components/home/front-door";
import { LettersChapter } from "@/components/home/letters-chapter";
import { MenuChapter } from "@/components/home/menu-chapter";
import { site } from "@/lib/site";

// The salon as a story: step through the front door, then read it chapter by chapter
export default function HomePage() {
  const { extras } = site.home;

  return (
    <>
      <FrontDoor />
      {extras.contents && <ContentsStrip />}
      {extras.marquee && <WordMarquee />}
      <MenuChapter />
      {extras.everyoneBand && <EveryoneBand />}
      <CharactersChapter />
      <LettersChapter />
      <FindingFable />
      <Epilogue />
    </>
  );
}
