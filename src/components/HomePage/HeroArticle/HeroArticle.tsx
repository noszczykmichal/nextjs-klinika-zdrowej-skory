"use client";

import { RevealWrapper } from "next-reveal";
import { PortableText, type PortableTextBlock } from "next-sanity";

import { HeroArticleData } from "@/types/types";
import { cn } from "@/lib/utils";
import { portableTextComponentConfig } from "@/utils/portableTextComponentConfig";

interface HeroArticleProps {
  headerText: string;
  subheaderText?: string;
  articleContent?: HeroArticleData[];
  portableArticleContent?: PortableTextBlock[];
}

export default function HeroArticle({
  headerText,
  subheaderText,
  articleContent = [],
  portableArticleContent = [],
}: HeroArticleProps) {
  let content;

  if (portableArticleContent.length > 0) {
    content = (
      <PortableText
        value={portableArticleContent}
        components={portableTextComponentConfig}
      />
    );
  } else {
    content = articleContent.map((el, index) => (
      <p
        className={cn(
          (el.padding ?? index < articleContent.length - 1) && "pb-6.5",
          el.bold && "font-semibold",
        )}
        key={el.id}
      >
        {el.paragraphContent}
      </p>
    ));
  }

  return (
    <article>
      <RevealWrapper
        origin="bottom"
        distance="20px"
        duration={500}
        delay={200}
        viewFactor={0.1}
        easing="cubic-bezier(0.645, 0.045, 0.355, 1)"
      >
        <div className="flex flex-col gap-x-12.5 lg:flex-row">
          <div className="whitespace-break-spaces lg:w-[50%]">
            <h2
              style={{
                fontSize: "var(--font-size-heading)",
              }}
              className="text-center font-extralight lg:text-left"
            >
              {headerText}
            </h2>
            {subheaderText && (
              <p className="mt-2 text-center text-[clamp(1.25rem,2vw,1.5rem)] font-light lg:text-left">
                {subheaderText}
              </p>
            )}
          </div>

          <div className="pt-6.5 text-justify text-[17px] lg:w-[50%] lg:pt-0">
            {content}
          </div>
        </div>
      </RevealWrapper>
    </article>
  );
}
