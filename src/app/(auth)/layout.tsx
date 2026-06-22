export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-on-background font-body-md text-body-md min-h-screen flex items-center justify-center relative overflow-hidden p-5 md:p-16">
      {children}
    </div>
  );
}
