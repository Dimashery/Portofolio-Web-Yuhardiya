export default function DashboardTemplate({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="animate-liquid-in motion-reduce:animate-none">{children}</div>
  );
}