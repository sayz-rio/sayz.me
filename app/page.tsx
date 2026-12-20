import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-black">
      <div className="text-center">
        <Image
          src="/sayz-transparent.png"
          alt="sayz.me logo"
          width={100}
          height={100}
          preload
          unoptimized
          draggable={false}
          className="mx-auto cursor-alias rounded-full shadow shadow-[#828282]"
        />
        <p className="mt-4 text-xl font-semibold text-white">sayz.me</p>
        <div className="mt-4 flex justify-center gap-5">
          <Link href="https://www.facebook.com/61592349326461" aria-label="Facebook">
            <Image src="/social/ic_facebook.svg" width={26} height={26} alt="" />
          </Link>
          <Link href="https://github.com/sayz-rio" aria-label="GitHub">
            <Image src="/social/ic_github.svg" width={26} height={26} alt="" />
          </Link>
          <Link href="https://discord.com/users/320032072414658570" aria-label="Discord">
            <Image src="/social/ic_discord.svg" width={26} height={26} alt="" />
          </Link>
          <Link href="https://x.com/sayz" aria-label="X">
            <Image src="/social/ic_x.svg" width={26} height={26} alt="" />
          </Link>
        </div>
      </div>
    </main>
  );
}
