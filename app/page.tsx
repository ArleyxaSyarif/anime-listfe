import Image from "next/image";
import ListAnime from "./components/animes/ListAnime";
import Link from "next/link";
import PopularAnimeList from "./components/animes/PopularAnimeList";
import Hero from "./components/Hero";
import LastAnimeList from "./components/animes/LastAnimeList";
import SearchAnime from "./components/SearchAnime";

export default function Home() {
  return (
    <div>

      <Hero />


      <div className="mt-12">
        <SearchAnime />

        <LastAnimeList limit={8} title="Anime" subtitle="Anime terbaru yang sedang trending" />


        <ListAnime limit={4} title="Eksplore Semua" subtitle="Eksplorasi seri anime musim ini" />

        <PopularAnimeList limit={4} title="Anime Populer" subtitle="Anime populer yang sedang trending" />

      </div>
    </div>
  );
}
