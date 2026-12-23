import { CoffeeCabinet } from "@/components/waiting-room/coffee-cabinet";
import { CoffeeTable } from "@/components/waiting-room/coffee-table";
import { Couch } from "@/components/waiting-room/couch";
import { Stool } from "@/components/waiting-room/stool";
import { WaterableFig } from "@/components/waiting-room/waterable-fig";
import { WoodFloor } from "@/components/wood-floor";

// The waiting corner behind the front door, drawn from the salon's own video: the cognac leather
// couch with its channelled back, a fig behind it, a black oval coffee table on a shag rug, and
// across the room a tan stool beside the black coffee cabinet with its little drinks fridge.
// It sits on the dark wood floor along the bottom of the room, either side of the styling chairs;
// on smaller screens there's only room for the floor (and, from tablet width, the fig), so the
// chairs still have something to stand on.
// The fig, the mints, the coffee maker and the drinks fridge each do something when tapped.
export function WaitingRoom() {
  return (
    <div
      aria-hidden
      className="wide-h700:h-33.25! wide-h460:h-25! narrow-h700:h-57.5 pointer-events-none absolute inset-x-0 bottom-0 h-68 sm:h-71.25 lg:h-75"
    >
      <WoodFloor />

      {/* The fig shows from tablet width up: in the left corner of the floor, behind the couch
          once there's room for it, or between the text and the stations on short wide screens */}
      <WaterableFig className="wide-h700:bottom-12! wide-h700:left-[42.5%]! wide-h460:hidden! wide-h700:h-72! wide-h700:w-24! absolute hidden h-82.5 w-27.5 sm:bottom-10 sm:left-[2%] sm:block lg:bottom-27.5" />

      <div className="absolute inset-0 hidden lg:block">
        {/* Left: rug, couch, coffee table */}
        <div className="absolute bottom-2.5 left-[3%] h-17.5 w-130 bg-[#e6dfd0] opacity-90 [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)] dark:opacity-60">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_5px,rgba(120,100,70,0.12)_5px,rgba(120,100,70,0.12)_7px)]" />
        </div>
        <Couch className="absolute bottom-11.5 left-[calc(2%+60px)] w-85" />
        <CoffeeTable className="absolute bottom-3.5 left-[calc(2%+190px)] w-52.5" />

        {/* Right: stool and coffee cabinet */}
        <Stool className="absolute right-[calc(3%+236px)] bottom-13 w-23" />
        <CoffeeCabinet className="absolute right-[3%] bottom-12 w-57" />
      </div>
    </div>
  );
}
