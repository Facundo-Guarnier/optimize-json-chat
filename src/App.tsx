import {
  useState,
  useCallback,
  useRef,
  type DragEvent,
  type ChangeEvent,
} from "react";
import { cleanChatJson, type ChatData, type CleanStats } from "./cleanChat";
import BrandFooter from "./components/BrandFooter";
import FloatingThemeToggle from "./components/FloatingThemeToggle";

interface ResultState {
  json: string;
  stats: CleanStats;
}

export default function App() {
  const [rawText, setRawText] = useState("");
  const [result, setResult] = useState<ResultState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processJson = useCallback((text: string, name: string | null) => {
    setError(null);
    setResult(null);
    setCopied(false);

    if (!text.trim()) {
      setError("El texto está vacío.");
      return;
    }

    try {
      const parsed: ChatData = JSON.parse(text);
      const { result: cleaned, stats } = cleanChatJson(parsed, text);
      const outputText = JSON.stringify(cleaned, null, 2);
      setResult({ json: outputText, stats });
      if (name) setFileName(name);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  // --- File reading helper ---
  const readFile = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setRawText(text);
        processJson(text, file.name);
      };
      reader.readAsText(file);
    },
    [processJson],
  );

  // --- Drag & Drop ---
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    readFile(file);
  };

  // --- File input ---
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    readFile(e.target.files?.[0]);
  };

  // --- Paste / manual ---
  const handleProcess = () => {
    processJson(rawText, null);
  };

  // --- Download ---
  const handleDownload = () => {
    if (!result) return;
    const blob = new Blob([result.json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const base = fileName ? fileName.replace(/\.json$/i, "") : "chat";
    a.download = `${base}_optimizado.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // --- Copy ---
  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- Reset ---
  const handleReset = () => {
    setRawText("");
    setResult(null);
    setError(null);
    setFileName(null);
    setCopied(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors">
      <main className="flex-1 flex flex-col items-center px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center">
          Optimizar JSON Chat AI Studio
        </h1>
        <p
          className="mb-8 text-center text-sm md:text-base max-w-xl text-on-surface-variant"
        >
          Elimina cadenas de pensamiento y campos innecesarios del historial de
          chat exportado de AI Studio.
        </p>

        {/* ---------- INPUT ZONE ---------- */}
        {!result && (
          <div className="w-full max-w-2xl space-y-4">
            {/* Drop zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
                isDragging
                  ? "border-primary bg-primary/10"
                  : "border-outline-variant hover:border-outline"
              }`}
            >
              <svg
                className="mx-auto mb-3 w-10 h-10 text-on-surface-variant"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                />
              </svg>
              <p
                className="font-medium text-on-surface"
              >
                Arrastrá un archivo JSON aquí o hacé click para seleccionar
              </p>
              <p
                className="text-xs mt-1 text-on-surface-variant"
              >
                Solo archivos .json
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div
                className="flex-1 h-px bg-outline-variant"
              />
              <span
                className="text-xs uppercase tracking-wider text-on-surface-variant"
              >
                o pegá el JSON
              </span>
              <div
                className="flex-1 h-px bg-outline-variant"
              />
            </div>

            {/* Textarea */}
            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder='{"chunkedPrompt": {"chunks": [...]}}'
              rows={8}
              className="w-full rounded-lg p-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary resize-y border bg-surface-container border-outline-variant text-on-surface placeholder-on-surface-variant/60"
            />

            {/* Process button */}
            <button
              onClick={handleProcess}
              disabled={!rawText.trim()}
              className="w-full py-3 rounded-lg font-semibold transition-colors bg-primary hover:opacity-90 text-on-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Optimizar JSON
            </button>

            {/* Error */}
            {error && (
              <div className="bg-error/10 border border-error/30 text-error rounded-lg p-3 text-sm">
                {error}
              </div>
            )}
          </div>
        )}

        {/* ---------- RESULT ZONE ---------- */}
        {result && (
          <div className="w-full max-w-2xl space-y-4">
            {/* Comparison table */}
            <ComparisonTable stats={result.stats} />

            {/* Preview */}
            <div className="relative">
              <pre
                className="rounded-lg p-4 text-xs font-mono max-h-80 overflow-auto border bg-surface-container border-outline-variant text-on-surface"
              >
                {result.json.slice(0, 5000)}
                {result.json.length > 5000 &&
                  "\n\n... (truncado en la vista previa)"}
              </pre>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleDownload}
                className="flex-1 py-3 rounded-lg font-semibold bg-primary hover:opacity-90 text-on-primary transition-colors"
              >
                Descargar JSON
              </button>
              <button
                onClick={handleCopy}
                className="flex-1 py-3 rounded-lg font-semibold transition-colors bg-surface-container-highest hover:opacity-90 text-on-surface"
              >
                {copied ? "¡Copiado!" : "Copiar al portapapeles"}
              </button>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-2 rounded-lg text-sm transition-colors border text-on-surface-variant hover:text-on-surface border-outline-variant hover:border-outline"
            >
              Procesar otro archivo
            </button>
          </div>
        )}
      </main>

      <BrandFooter compact />
      <FloatingThemeToggle />
    </div>
  );
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function pct(original: number, cleaned: number): string {
  if (original === 0) return "—";
  const diff = ((cleaned - original) / original) * 100;
  return `${diff > 0 ? "+" : ""}${diff.toFixed(1)}%`;
}

function RoleBadges({
  breakdown,
}: {
  breakdown: Record<string, number>;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {Object.entries(breakdown).map(([role, count]) => (
        <span
          key={role}
          className="px-1.5 py-0.5 rounded-full text-xs font-medium bg-surface-container-high text-on-surface"
        >
          {role}: {count}
        </span>
      ))}
    </div>
  );
}

function ComparisonTable({
  stats,
}: {
  stats: CleanStats;
}) {
  const headerCls = "text-left text-xs font-semibold uppercase tracking-wide text-on-surface-variant";
  const cellCls = "py-2 text-on-surface";
  const borderCls = "border-outline-variant";

  const rows: {
    label: string;
    original: React.ReactNode;
    result: React.ReactNode;
    change: string;
  }[] = [
    {
      label: "Chunks",
      original: stats.originalChunks.toLocaleString(),
      result: stats.cleanedChunks.toLocaleString(),
      change: pct(stats.originalChunks, stats.cleanedChunks),
    },
    {
      label: "Tamaño",
      original: formatBytes(stats.originalSizeBytes),
      result: formatBytes(stats.cleanedSizeBytes),
      change: pct(stats.originalSizeBytes, stats.cleanedSizeBytes),
    },
    {
      label: "Caracteres",
      original: stats.totalCharsOriginal.toLocaleString(),
      result: stats.totalCharsCleaned.toLocaleString(),
      change: pct(stats.totalCharsOriginal, stats.totalCharsCleaned),
    },
  ];

  return (
    <div
      className="rounded-lg border overflow-hidden bg-surface-container border-outline-variant"
    >
      <table className="w-full text-sm">
        <thead>
          <tr className={`border-b ${borderCls}`}>
            <th className={`${headerCls} pl-4 py-2`}>Métrica</th>
            <th className={`${headerCls} py-2`}>Original</th>
            <th className={`${headerCls} py-2`}>Resultado</th>
            <th className={`${headerCls} pr-4 py-2 text-right`}>Cambio</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className={`border-b ${borderCls}`}>
              <td
                className={`pl-4 ${cellCls} font-medium text-on-surface-variant`}
              >
                {row.label}
              </td>
              <td className={cellCls}>{row.original}</td>
              <td className={cellCls}>{row.result}</td>
              <td
                className={`pr-4 ${cellCls} text-right font-semibold text-primary`}
              >
                {row.change}
              </td>
            </tr>
          ))}
          {/* Roles row spanning */}
          <tr>
            <td
              className="pl-4 pt-2 pb-3 font-medium align-top text-on-surface-variant"
            >
              Roles
            </td>
            <td className="pt-2 pb-3 align-top">
              <RoleBadges breakdown={stats.roleBreakdownOriginal} />
            </td>
            <td className="pt-2 pb-3 align-top">
              <RoleBadges breakdown={stats.roleBreakdownCleaned} />
            </td>
            <td className="pr-4 pt-2 pb-3 text-right font-semibold text-error align-top">
              {stats.removedChunks > 0
                ? `−${stats.removedChunks} thought`
                : "—"}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
