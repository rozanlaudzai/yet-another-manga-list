import Image from "next/image";

interface MangaCardProps {
  title: string;
  imageUrl: string;
}

export default function MangaCard({ title, imageUrl }: MangaCardProps) {
  return (
    <div className="flex flex-col items-center m-3 p-3 border-2 border-solid hover:shadow-2xl active:shadow-2xl">
      <Image src={imageUrl} alt="error image" height={200} width={200} />
      <p>{title}</p>
    </div>
  );
}
