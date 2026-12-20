import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-black">
      <div className="text-center">
        <Image
          src="https://ucarecdn.com/86e3de83-bd71-4ba0-9da7-d9d9335d8ee2/sayztransparent.png"
          alt="sayz.me logo"
          width={100}
          height={100}
          preload
          unoptimized
          draggable={false}
          className="mx-auto cursor-alias rounded-full shadow shadow-[#828282]"
        />
        <p className="mt-2 text-xl font-semibold text-white">sayz.me</p>
        <div className="mt-2 flex justify-center gap-2">
          <a href="https://www.facebook.com/sayz.moon" aria-label="Facebook">
            <Image src="/social/ic_facebook.svg" width={26} height={26} alt="" />
          </a>
          <a href="https://github.com/sayz-rio" aria-label="GitHub">
            <Image src="/social/ic_github.svg" width={26} height={26} alt="" />
          </a>
        </div>
      </div>
    </main>
  );
}
