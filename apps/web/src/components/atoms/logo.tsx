import Image from "next/image";
import Link from "next/link";

const size = { width: 180, height: 60 };

type LogoProps = {
  /** `inverse` é a versão para fundos escuros, como o rodapé. */
  tone?: "default" | "inverse";
};

export function Logo({ tone = "default" }: LogoProps) {
  return (
    <Link href="/" aria-label="Hermex, página inicial" className="shrink-0">
      {tone === "default" && (
        <Image
          src="/brand/logo.svg"
          alt=""
          {...size}
          loading="eager"
          className="dark:hidden"
        />
      )}
      <Image
        src="/brand/logo-inverse.svg"
        alt=""
        {...size}
        loading="eager"
        className={tone === "default" ? "hidden dark:block" : ""}
      />
    </Link>
  );
}
