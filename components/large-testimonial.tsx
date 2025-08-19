"use client";

import Image from "next/image";
import { useState } from "react";

export function LargeTestimonial() {
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  return (
    <section className="w-full px-5 overflow-hidden flex justify-center items-center">
      <div className="flex-1 flex flex-col justify-start items-start overflow-hidden">
        <div className="self-stretch px-4 py-12 md:px-6 md:py-16 lg:py-28 flex flex-col justify-start items-start gap-2">
          <div className="self-stretch flex justify-between items-center">
            <div className="flex-1 px-4 py-8 md:px-12 lg:px-20 md:py-8 lg:py-10 overflow-hidden rounded-lg flex flex-col justify-center items-center gap-6 md:gap-8 lg:gap-11">
              <div className="w-full max-w-[1024px] text-center text-foreground leading-7 md:leading-10 lg:leading-[64px] font-medium text-lg md:text-3xl lg:text-6xl">
                {
                  "Synclio ai's automation platform eliminated our manual bottlenecks and gave us back 40 hours per week to focus on growth."
                }
              </div>
              <div className="flex justify-start items-center gap-5">
                <div className="relative">
                  <Image
                    src="/images/guillermo-rauch.png"
                    alt="Michael Torres avatar"
                    width={48}
                    height={48}
                    className={`w-12 h-12 relative rounded-full transition-all duration-500 ${
                      avatarLoaded
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95"
                    }`}
                    style={{ border: "1px solid rgba(0, 0, 0, 0.08)" }}
                    loading="lazy"
                    onLoad={() => setAvatarLoaded(true)}
                  />
                  {!avatarLoaded && (
                    <div className="absolute inset-0 w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full animate-pulse" />
                  )}
                </div>
                <div className="flex flex-col justify-start items-start">
                  <div className="text-foreground text-base font-medium leading-6">
                    Michael Torres
                  </div>
                  <div className="text-muted-foreground text-sm font-normal leading-6">
                    {"CEO, ScaleUp Industries"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
