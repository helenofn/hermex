const format = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  // 120 vira "R$ 120"; 120.5 vira "R$ 120,50".
  trailingZeroDisplay: "stripIfInteger",
});

type PriceProps = {
  /** Valor em reais. */
  amount: number;
  unit?: string;
};

export function Price({ amount, unit = "diária" }: PriceProps) {
  return (
    <p className="flex items-center">
      <span className="font-heading text-heading-xs font-bold">
        {format.format(amount)}
      </span>
      <span className="text-xl leading-[1.2]">/{unit}</span>
    </p>
  );
}
