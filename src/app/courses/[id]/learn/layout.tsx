
export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-950 text-white h-screen overflow-hidden">
      {children}
    </div>
  );
}
