// The salon's dark wood floor with the baseboard along the top, boards running across.
// Fills whatever box it's put in.
export function WoodFloor() {
  return (
    <>
      <div className="bg-trim/70 absolute inset-x-0 top-0 h-2" />
      <div className="absolute inset-x-0 top-2 bottom-0 bg-[repeating-linear-gradient(to_bottom,#4a3527_0,#4a3527_17px,#3a291e_17px,#3a291e_18px)] dark:brightness-75">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35),transparent_40%,rgba(255,255,255,0.04))]" />
      </div>
    </>
  );
}
