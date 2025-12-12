import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useEffect } from "react";
import { settingsStore } from "store/settingsStore";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

const cacheRtl = createCache({
  key: "mui-rtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

const cacheLTR = createCache({
  key: "mui-ltr",
});

export const RTLProviderWrapper = ({ children }: { children: JSX.Element }) => {
  const direction = settingsStore((state) => state.direction);

  useEffect(() => {
    document.dir = direction;
  }, [direction]);

  return (
    <CacheProvider value={direction === "rtl" ? cacheRtl : cacheLTR}>
      {children}
    </CacheProvider>
  );
};
