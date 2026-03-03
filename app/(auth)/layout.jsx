export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-midnight-950 flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23D4AF37' fill-opacity='0.3'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }} />
      </div>
      {/* Gold Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl" />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
