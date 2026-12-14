type ProfileCardProps = { name: string; email: string; createdAt: string };

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "America/Sao_Paulo",
});

export function ProfileCard({ name, email, createdAt }: ProfileCardProps) {
  const rows = [
    ["Nome", name],
    ["E-mail", email],
    ["Conta criada em", dateFormat.format(new Date(createdAt))],
  ];
  return (
    <dl className="divide-y divide-border rounded-xl border border-border bg-surface px-5">
      {rows.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-1 py-4 sm:flex-row">
          <dt className="w-44 shrink-0 text-sm text-muted">{label}</dt>
          <dd className="min-w-0 text-sm break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
