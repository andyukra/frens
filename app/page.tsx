import Link from "next/link";
import localFont from "next/font/local";
import { getAvatars } from "@/lib/dbConsults";
import AvatarsCarrousel from "@/components/AvatarsCarrousel";
import Snow from '@/components/Snow';

const StardustChristmasFont = localFont({
  src: [
    {
      path: "./fonts/Stardust-Christmas.woff2",
      weight: "600",
      style: "bold",
    },
  ],
  display: "swap",
});
const LTSaedaFont = localFont({
  src: [
    {
      path: "./fonts/LTSaeada-Regular.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  display: "swap",
});

export default async function Index() {
  const { message } = await getAvatars(30);
  return (
    <main>
      <Snow />
      <section className="lg:grid lg:grid-cols-2 px-10 pb-[64px] gap-5 items-center h-[calc(100dvh-64px)] flex justify-center">
        <div className="flex flex-col gap-5">
          <div
            //@ts-ignore
            style={{ cornerShape: "squircle", borderRadius: "1rem" }}
            className="text p-5 bg-gradient-to-br from-red-700/85 via-emerald-800/75 to-amber-400/40 rounded-xl text-white backdrop-blur-sm"
          >
            <h1
              className="md:text-[10rem] text-8xl font-bold md:mb-8 mb-5"
              style={StardustChristmasFont.style}
            >   
              <span style={StardustChristmasFont.style} className="text-white">
                &lt;
              </span>
              <span style={StardustChristmasFont.style} className="text-red-500">
                F
              </span>
              <span style={StardustChristmasFont.style} className="text-white">
                r
              </span>
              <span style={StardustChristmasFont.style} className="text-green-500">
                e
              </span>
              <span style={StardustChristmasFont.style} className="text-white">
                n
              </span>
              <span style={StardustChristmasFont.style} className="text-red-500">
                s
              </span>
              <span style={StardustChristmasFont.style} className="text-white">
                &gt;
              </span>
            </h1>
            <p
              //@ts-ignore
              style={LTSaedaFont.style}
              className="md:text-2xl text-lg text-white font-[300]"
            >
              Una sencilla página de noticias, chismes, capturas y muchas mas
              tonterías del chat, sean todos bienvenidos, espero que puedan
              disfrutar el contenido que aqui se presenta, no se lo tomen a mal,
              es solo para divertirse, muchas gracias y a disfrutar!
            </p>
            <Link href="/home">
              <button
                //@ts-ignore
                style={{ cornerShape: "squircle", borderRadius: "0.5rem" }}
                className="mt-4 px-5 py-3 pointer font-[600] md:text-lg text-md tracking-widest text-white bg-[var(--primary)] hover:bg-[var(--secondary)] transition"
              >
                Visitar
              </button>
            </Link>
          </div>
          <AvatarsCarrousel avatars={message} />
        </div>
        <div className="image hidden lg:block">
          <img
            src="/pic.webp"
            alt="pic"
            style={{ maskImage: "linear-gradient(black 80%, transparent)" }}
          />
        </div>
      </section>
      <img
        className="fixed bottom-0 left-0 w-full z-[-1] h-full object-cover"
        src="/bgWaves.svg"
        alt="waves"
      />
    </main>
  );
}
