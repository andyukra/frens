"use client";

import Link from "next/link";
//@ts-ignore
import { Delete } from "@/app/actions/serverActions";
import { toast } from "react-toastify";
import localFont from 'next/font/local';
//HOOKS
import { useSession } from "next-auth/react";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useImageViewer } from "@/lib/stores/dialogs";
//COMPONENTS AND UI
import {
  FaEllipsis,
  FaSpinner,
  FaArrowRightFromBracket,
  FaDeleteLeft,
} from "react-icons/fa6";
import YtPlayer from "@/components/YtPlayer";
import Clipboard from "@/components/Clipboard";
import CardHeader from "@/components/CardHeader";
import RelativeTime from "@/components/RelativeTime";
import SocialActions from "@/components/SocialActions";
//TYPES IMPORT
import type { Publication } from "@/lib/types/publication";
//GLOBAL VARS
const LTSaedaFont = localFont({
  src: [
    {
      path: "../app/fonts/LTSaeada-Black.woff2",
      weight: "800",
      style: "black",
    },
    {
      path: "../app/fonts/LTSaeada-Regular.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  display: "swap",
});
const vip = "vipPub";
const normal = "overflow-hidden bg-gradient-to-br from-red-700/85 via-emerald-800/75 to-amber-400/40 rounded-xl text-white backdrop-blur-sm";
//TYPES
type Props = { info: Publication };
//MAIN FC
export default function Pub({ info }: Props) {
  //HOOKS
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [opts, setOpts] = useState<boolean>(false);
  const [delLoader, setDelLoader] = useState<boolean>(false);
  //MODAL IMAGE VIEWER
  const { setData: setImageData } = useImageViewer();
  //FCs AND HANDLERS
  async function deletePub() {
    if (info.author !== session?.user?.name) return;
    if (!confirm("Seguro que desea eliminar esto?")) return;
    setDelLoader(true);
    const form = new FormData();
    const type = info.image
      ? "image"
      : info.yt
        ? "yt"
        : info.audio
          ? "audio"
          : "text";
    form.append("type", type);
    form.append("id", info._id);
    if (type == "image") {
      const code = info.image.match(/.{24}$/)[0];
      form.append("src", code);
    } else if (type == "audio") {
      const code = info.audio.match(/.{24}$/)[0];
      form.append("src", code);
    }
    const res = await Delete(form);
    //CLOSE MENU
    setOpts(false);
    setDelLoader(false);
    if (res.message == "OK") {
      queryClient.invalidateQueries({ queryKey: ["pubs"] });
      toast.success("Publicación eliminada con éxito!");
    } else {
      toast.error("No se pudo eliminar el post");
    }
  }
  function detectImg(txt: string) {
    if (!/^https.+(png|jpg|jpeg|avif|webm|bmp|gif)$/i.test(txt)) {
      return (
        <p className="mt-2 rounded-lg font-normal text-xl text-[var(--secondaryTextLight)]">
          {txt}
        </p>
      );
    } else {
      return (
        <div className="w-full">
          <img
            alt="imagen linda"
            src={txt}
            className="mt-4 w-full h-auto max-h-[500px]"
            //@ts-ignore
            style={{ cornerShape: "squircle", borderRadius: "1rem" }}
          />
        </div>
      );
    }
  }
  return (
    <article
      //@ts-ignore
      style={{ cornerShape: "squircle", borderRadius: "1rem" }}
      className={`mb-3 inline-block w-full ${info.vip ? vip : normal} shadow-lg ring-2 ring-white`}
    >
      {/* CARD HEADER */}
      <div className="flex items-center justify-between py-2 pl-2 pr-4">
        <CardHeader pub={info} pubDate={<RelativeTime date={info.date} vip={info.vip}/>} />
        {/* ACTIONS */}
        <div className="relative">
          {opts && (
            <ul className="absolute top-0 z-30 right-0 text-black p-2 w-[170px] rounded-lg shadow-md flex flex-col gap-1 items-center justify-center bg-white origin-top-right">
              <li className="w-full">
                <Link
                  href={`/pub/${info._id}`}
                  className="cursor-pointer hover:bg-slate-100 rounded w-full flex justify-between p-3"
                >
                  <p className="font-bold text-md">Visitar</p>
                  <FaArrowRightFromBracket color="black" size={20} />
                </Link>
              </li>
              <li className="cursor-pointer hover:bg-slate-100 rounded w-full flex justify-between p-3">
                <p className="font-bold text-md">Copiar link</p>
                <Clipboard pubId={info._id} color="black" />
              </li>
              {info.author === session?.user?.name && (
                <li
                  onClick={() => deletePub()}
                  className="cursor-pointer hover:bg-red-200 rounded w-full flex justify-between p-3"
                >
                  <p className="font-bold text-md text-red-500">Eliminar</p>
                  {delLoader == true ? (
                    <FaSpinner className="animate-spin" color="red" size={20} />
                  ) : (
                    <FaDeleteLeft color="red" size={20} />
                  )}
                </li>
              )}
              <li
                onClick={() => setOpts(false)}
                className="cursor-pointer bg-black rounded w-full flex justify-center p-1"
              >
                <p className="font-bold text-md text-white">Cancelar</p>
              </li>
            </ul>
          )}
          <FaEllipsis
            onClick={() => setOpts(!opts)}
            color={info.vip ? "white" : "white"}
            size={25}
            className="cursor-pointer"
          />
        </div>
      </div>
      {/* CARD BODY */}
      <div id="body">
        {/* TITLE DESCRIPTION */}
        <div id="contentTxt" className="py-4 px-4">
          <h2
            //@ts-ignore
            style={{ cornerShape: "squircle", borderRadius: "0.5rem" }}
            className={`${LTSaedaFont.className} font-black ${info.vip ? "text-white" : "text-[var(--primaryTextLight)]"} text-xl`}
          >
            {info.title}
          </h2>
          {info?.description && detectImg(info.description)}
        </div>
        {/* IMAGES */}
        {info?.image && (
          <div className="w-full flex">
            <button
              className="w-full"
              onClick={() => setImageData(info.image, info.title)}
            >
              <img
                alt="imagen linda"
                src={info.image}
                className="w-full h-full"
              />
            </button>
          </div>
        )}
        {/* YOUTUBE VIDEO */}
        {info?.yt && <YtPlayer link={info.yt} />}
        {/* AUDIO */}
        {info?.audio && (
          <audio
            src={info.audio}
            controls
            className="w-11/12 mx-auto my-4"
          ></audio>
        )}
      </div>
      {/* SOCIAL ACTIONS */}
      <SocialActions data={{
        PubId: info._id,
        likesCount: info.likes.length,
        favsCount: info.favourite,
        comments: info.comments,
        isAuth: Boolean(session?.user?.email),
        vip: info.vip
      }}/>
    </article>
  );
}
