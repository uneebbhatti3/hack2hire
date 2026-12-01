import Image from "next/image";

import { cn } from "@/lib/utils";

// The file names describe the artwork, not the theme: logo-dark.png has dark
// lettering (for the light theme), logo-light.png has light lettering (for
// the dark theme). Both render; CSS shows the right one, so there is no
// theme flash or hydration mismatch.
const WIDTH = 3000;
const HEIGHT = 529;

export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const shared = {
    width: WIDTH,
    height: HEIGHT,
    priority,
    sizes: "200px",
  };

  return (
    <>
      <Image
        src="/logo-dark.png"
        alt="Hack2Hire"
        {...shared}
        className={cn("h-7 w-auto dark:hidden", className)}
      />
      <Image
        src="/logo-light.png"
        alt="Hack2Hire"
        {...shared}
        className={cn("hidden h-7 w-auto dark:block", className)}
      />
    </>
  );
}
