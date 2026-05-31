"use client";

export const dynamic = "force-dynamic";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="it">
      <body className="flex flex-col items-center justify-center min-h-screen p-6 text-center" style={{ backgroundColor: "#0A0A0A", color: "#FFFFFF", fontFamily: "sans-serif" }}>
        <h2 className="text-3xl font-semibold mb-4" style={{ color: "#D40000" }}>
          Si è verificato un errore
        </h2>
        <p className="text-sm mb-6 max-w-md" style={{ color: "#B0B0B0" }}>
          Ci scusiamo per l&apos;inconveniente. Si è verificato un errore imprevisto nel sistema.
        </p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 text-xs tracking-widest uppercase text-white transition-all duration-300"
          style={{ backgroundColor: "#D40000", border: "none", cursor: "pointer" }}
        >
          Riprova
        </button>
      </body>
    </html>
  );
}
