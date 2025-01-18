"use client";

import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";

const ScrollToTopInner = ({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) => {
  const pathname = usePathname();
  const scrollableRef = useRef<any>(null);

  useEffect(() => {
    if (scrollableRef.current) {
      scrollableRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname]);

  return (
    <div ref={scrollableRef} className={className} suppressHydrationWarning>
      {children}
    </div>
  );
};

export default ScrollToTopInner;
