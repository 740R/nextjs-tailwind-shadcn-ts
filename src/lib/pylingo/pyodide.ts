// In-browser Python execution via Pyodide (loaded lazily from CDN).
// Falls back to graceful error messages if Pyodide fails to load.

declare global {
  interface Window {
    loadPyodide?: (config?: { indexURL?: string }) => Promise<PyodideInstance>;
  }
}

interface PyodideInstance {
  runPython: (code: string) => unknown;
  runPythonAsync: (code: string) => Promise<unknown>;
}

let pyodidePromise: Promise<PyodideInstance | null> | null = null;
let pyodide: PyodideInstance | null = null;

const PYODIDE_VERSION = "0.26.4";
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

function injectScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(
      `script[src="${src}"]`
    ) as HTMLScriptElement | null;
    if (existing) {
      if (existing.dataset.loaded === "true") resolve();
      else {
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", () => reject(new Error("load error")));
      }
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.addEventListener("load", () => {
      s.dataset.loaded = "true";
      resolve();
    });
    s.addEventListener("error", () => reject(new Error("Failed to load Pyodide script")));
    document.head.appendChild(s);
  });
}

export async function ensurePyodide(): Promise<PyodideInstance | null> {
  if (pyodide) return pyodide;
  if (pyodidePromise) return pyodidePromise;

  pyodidePromise = (async () => {
    try {
      await injectScript(`${PYODIDE_URL}pyodide.js`);
      if (!window.loadPyodide) return null;
      pyodide = await window.loadPyodide({ indexURL: PYODIDE_URL });
      return pyodide;
    } catch (e) {
      console.warn("Pyodide failed to load:", e);
      return null;
    }
  })();
  return pyodidePromise;
}

export interface RunResult {
  output: string;
  error: string | null;
  loaded: boolean;
}

export async function runPython(code: string): Promise<RunResult> {
  const py = await ensurePyodide();
  if (!py) {
    return {
      output: "",
      error: "Python runtime unavailable. Check your connection and try again.",
      loaded: false,
    };
  }
  try {
    // Redirect stdout to a string buffer
    py.runPython(
      "import sys, io\n" +
        "sys.stdout = io.StringIO()\n" +
        "sys.stderr = io.StringIO()\n"
    );
    await py.runPythonAsync(code);
    const output = String(py.runPython("sys.stdout.getvalue()"));
    return { output: output.replace(/\n$/, ""), error: null, loaded: true };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    // Try to pull stderr as well
    let stderr = "";
    try {
      stderr = String(py.runPython("sys.stderr.getvalue()"));
    } catch {
      /* ignore */
    }
    return {
      output: stderr.replace(/\n$/, ""),
      error: msg.split("\n").slice(-2).join("\n").trim() || msg,
      loaded: true,
    };
  }
}

// Normalize code for fair comparison: remove leading/trailing whitespace
// on each line, collapse blank lines, and lowercase keywords consistently.
export function normalizeCode(code: string): string {
  return code
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .join("\n")
    .trim();
}

// Check if a normalized answer matches any of the acceptable patterns.
// Patterns are also normalized; if a pattern looks like a regex (starts with /)
// we test against it; otherwise exact match.
export function codeMatches(
  answer: string,
  acceptable: string[]
): boolean {
  const a = normalizeCode(answer);
  return acceptable.some((pattern) => {
    const p = normalizeCode(pattern);
    if (p.startsWith("/") && p.endsWith("/")) {
      try {
        const re = new RegExp(p.slice(1, -1));
        return re.test(a);
      } catch {
        return false;
      }
    }
    return p === a;
  });
}
