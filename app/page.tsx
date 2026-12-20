import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "./lib/config";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-black">
      <div className="text-center">
        <Image
          src={siteConfig.logo.src}
          alt={siteConfig.logo.alt}
          width={siteConfig.logo.width}
          height={siteConfig.logo.height}
          preload
          unoptimized
          draggable={false}
          className="mx-auto cursor-alias rounded-full shadow shadow-[#828282]"
        />
        <p className="mt-4 text-xl font-semibold text-white">{siteConfig.name}</p>
        <div className="mt-4 flex justify-center gap-5">
          {siteConfig.socials.map(({ label, href, icon }) => (
            <Link key={label} href={href} aria-label={label}>
              <Image
                src={icon}
                width={siteConfig.socialIconSize}
                height={siteConfig.socialIconSize}
                alt=""
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
