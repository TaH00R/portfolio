import { useEffect, useState } from "react";
import { getStars } from "./github";

export type Stars = Record<string, number>;

// Shared, so a page view makes one request however many components use it.
let request: ReturnType<typeof getStars> | undefined;

/** Stars by repo URL: the counts from the build, then the live ones. */
export function useStars(initial: Stars | null): Stars {
  const [stars, setStars] = useState(initial ?? {});

  useEffect(() => {
    let active = true;
    request ??= getStars();

    request.then((latest) => {
      if (active && latest) setStars(latest);
    });

    return () => {
      active = false;
    };
  }, []);

  return stars;
}
