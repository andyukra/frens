import Link from "next/link";
import localFont from "next/font/local";
import { getAvatars } from "@/lib/dbConsults";
import AvatarsCarrousel from "@/components/AvatarsCarrousel";
import Snow from '@/components/Snow';

const JollykinsFont = localFont({
  src: [
    {
      path: "./fonts/Jollykins.woff2",
      weight: "600",
      style: "bold",
    },
  ],
  display: "swap",
});
const MirageFont = localFont({
  src: [
    {
      path: "./fonts/MirageRegular.woff2",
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
            className="text p-10 bg-gradient-to-br from-red-700/85 via-emerald-800/75 to-amber-400/40 rounded-xl text-white backdrop-blur-sm"
          >
            <h1
              className="md:text-8xl text-6xl font-bold text-red-400 md:mb-14 mb-10"
              style={JollykinsFont.style}
            >
              F
              <span style={JollykinsFont.style} className="text-white">
                r
              </span>
              <span style={JollykinsFont.style} className="text-green-500">
                e
              </span>
              <span style={JollykinsFont.style} className="text-white">
                n
              </span>
              s
            </h1>
            <p
              //@ts-ignore
              style={MirageFont.style}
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
                className="mt-4 px-5 py-3 pointer font-[600] text-white bg-[var(--primary)] hover:bg-[var(--secondary)] transition"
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
