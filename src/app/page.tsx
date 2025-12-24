import MangaCard from "@/components/MangaCard";

interface MangaResponse {
  data: [
    {
      mal_id: string;
      title: string;
      images: {
        webp: {
          image_url: string;
        };
      };
    }
  ];
}

export default async function Home() {
  const response = await fetch("https://api.jikan.moe/v4/top/manga");
  const decoded: MangaResponse = await response.json();

  return (
    <div className="flex flex-col items-center">
      <h1>Top Manga</h1>

      {/* manga list */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
        {decoded.data.map((value) => {
          return (
            <MangaCard
              key={value.mal_id}
              title={value.title}
              imageUrl={value.images.webp.image_url}
            />
          );
        })}
      </div>
    </div>
  );
}
