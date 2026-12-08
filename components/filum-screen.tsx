import Image, { type StaticImageData } from "next/image";
import { ScrollReveal } from "@/components/product-page-shared";

export function FilumScreen({
  lightImage,
  darkImage,
  alt,
}: {
  lightImage: StaticImageData;
  darkImage: StaticImageData;
  alt: string;
}) {
  return (
    <ScrollReveal
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      className="motion-reduce:opacity-100! motion-reduce:transform-none!"
    >
      <figure className="overflow-hidden rounded-xl filum-mockup sm:rounded-2xl">
        <Image src={lightImage} alt={alt} unoptimized className="block h-auto w-full dark:hidden" />
        <Image src={darkImage} alt={alt} unoptimized className="hidden h-auto w-full dark:block" />
      </figure>
    </ScrollReveal>
  );
}
