import Link from "next/link";
import { buttonClass } from "@/components/atoms/button";
import { Price } from "@/components/atoms/price";
import { VehicleImage } from "@/components/atoms/vehicle-image";

type VehicleCardProps = {
  name: string;
  description: string;
  /** Valor da diária em reais. */
  dailyRate: number;
  image: { src: string; padded?: boolean };
  href: string;
};

export function VehicleCard({
  name,
  description,
  dailyRate,
  image,
  href,
}: VehicleCardProps) {
  return (
    <article className="flex w-full max-w-[360px] flex-col items-center gap-4 rounded-sm bg-surface p-8 shadow-card">
      <VehicleImage {...image} />
      <div className="flex w-full max-w-[280px] flex-1 flex-col gap-4">
        <div className="flex flex-1 flex-col gap-2">
          <h3 className="text-xl leading-[1.25]">{name}</h3>
          <p className="min-h-[25px] text-base leading-[1.2]">{description}</p>
        </div>
        <Price amount={dailyRate} />
        <Link href={href} className={buttonClass()}>
          Ver detalhes<span className="sr-only"> de {name}</span>
        </Link>
      </div>
    </article>
  );
}
