import { Suspense } from "react";
import moment from "moment";
//@ts-ignore
import "moment/locale/es";
import { getPub } from "@/lib/dbConsults";
import { Nunito } from "next/font/google";
//COMPONENTS IMPORT
import ComentariesBox from "@/components/ComentariesBox";
import YtPlayer from "@/components/YtPlayer";
import CardHeader from "@/components/CardHeader";
import BackButton from "@/components/BackButton";
import BasicSkeleton from '@/components/BasicSkeleton';
import PubImage from '@/components/PubImage';
import Snow from '@/components/Snow';
//TYPES
import type { Publication } from '@/lib/types/publication';
//GLOBAL VARS
moment.locale("es");
const nunito = Nunito({ subsets: ["latin"], weight: ["900", "800"] });
const vip = 'vipPub';
const normal = 'overflow-hidden shadow-xl';
//COMPONENTS
function Empty() {
  return (
    <main className="min-h-[calc(100dvh-64px)] flex flex-col items-center justify-center gap-5 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-center">
        No se ha encontrado
      </h1>

      <BackButton />
    </main>
  );
}
export default function Pub({ params }) {
  return (
    <Suspense fallback={<BasicSkeleton scale="full" />}>
      <Publication params={params} />
    </Suspense>
  );
}
//MAIN FC
async function Publication({ params }) {
  const { id } = await params;
  if (!id || !/^[a-f\d]{24}$/i.test(id)) return <Empty />;
  const { message } = await getPub(id);
  if (!message) return <Empty />;
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-8">
      <Snow />
      {/* BACK */}
      <div className="py-4">
        <BackButton />
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">

        {/* PUBLICATION */}
        <section>
          <article 
            //@ts-ignore
            style={{cornerShape: 'squircle', borderRadius: '2rem'}}
            className={`${message.vip ? vip : normal} bg-gradient-to-br from-red-700/85 via-emerald-800/75 to-amber-400/40 rounded-xl text-white backdrop-blur-sm`}
          >

            {/* HEADER */}
            <div className="p-5">
              <CardHeader
                pub={message}
                pubDate={moment(message.date).fromNow()}
              />
            </div>

            {/* TITLE */}
            <div className="px-5">
              <h1
                //@ts-ignore
                style={{cornerShape: 'squircle', borderRadius: '0.8rem'}}
                className={`${nunito.className} text-center text-xl font-[900]`}
              >
                {message.title}
              </h1>
            </div>

            {/* MEDIA */}
            <div className="p-5">

              {message.image && (
                <div className="overflow-hidden rounded-xl p-1">
                  <PubImage image={message.image} title={message.title} />
                </div>
              )}

              {message.yt && (
                <div className="overflow-hidden rounded-xl">
                  <YtPlayer link={message.yt} />
                </div>
              )}

              {message.audio && (
                <div className="rounded-xl bg-gray-100 p-4">
                  <audio
                    className="w-full"
                    src={message.audio}
                    controls
                  />
                </div>
              )}

            </div>

            {/* DESCRIPTION */}
            {message.description && (
              <div className="px-5 py-5">
                <p className="whitespace-pre-wrap leading-7">
                  {message.description}
                </p>
              </div>
            )}

          </article>
        </section>

        {/* COMMENTS */}
        <section className="lg:sticky lg:top-4">
          <article 
            //@ts-ignore
            style={{cornerShape: 'squircle', borderRadius: '1.5rem'}}
            className="flex max-h-[calc(100dvh-2rem)] min-h-[500px] flex-col shadow-xl overflow-hidden bg-gradient-to-br from-red-700/85 via-emerald-800/75 to-amber-400/40 rounded-xl text-white backdrop-blur-sm"
          >

            <header className="p-5">
              <h2 className="text-xl font-bold">
                Comentarios
              </h2>
            </header>

            <ComentariesBox
              comments={message.comments || []}
              pubId={message._id.toString()}
            />

          </article>
        </section>

      </div>
    </main>
  );
}