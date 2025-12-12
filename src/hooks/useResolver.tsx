import { useEffect, useState } from "react";

/**
 * Description
 * - this hook will fetch the necessary data for the system and fill the global states
 *
 * Note
 * - if you start the system without this hook you'll  get 404 on most of the routes when we reload any page and errors
 */
export const useResolver = () => {
  // const setMeStore = useMe((state) => state.set);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(function () {
      setLoading(false);
    }, 1000);

    return () => {};
  }, []);

  return { appReady: !loading };
};
