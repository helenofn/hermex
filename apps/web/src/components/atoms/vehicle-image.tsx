import Image from "next/image";

type VehicleImageProps = {
  src: string;
  alt?: string;
  /** Margem em volta do carro. Desative se a foto já tiver espaço em volta. */
  padded?: boolean;
};

export function VehicleImage({
  src,
  alt = "",
  padded = true,
}: VehicleImageProps) {
  return (
    <div className="relative aspect-[7/4] w-full max-w-[280px] bg-media">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="280px"
        className={`object-contain ${padded ? "px-[10%] py-3" : ""}`}
      />
    </div>
  );
}
