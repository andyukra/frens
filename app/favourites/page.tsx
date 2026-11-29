import { getFavourites } from "@/lib/dbConsults";
import { Publication } from "@/lib/types/publication";
//UI
import Pub from "@/components/Pub";
import Snow from '@/components/Snow';

export const instant = false;

export default async function Favourites() {
  const { message, errors } = await getFavourites();

  if (errors) return <h1>{errors}</h1>;
  const favourites: Publication[] = JSON.parse(message);

  return (
    <section className="lg:px-20 px-4 mt-5">
      <Snow />
      {favourites.length === 0 ? (
        <h1>No tienes favoritos</h1>
      ) : (
        <div className="lg:columns-4 md:columns-2 mt-2 break-inside-avoid w-full">
            {favourites.map((elem, i) => <Pub info={elem} key={i} />)}
        </div>
      )}
    </section>
    )
}
