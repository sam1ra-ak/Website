import { profile } from "../../data";

export type DocKey = "resume" | "secure-exam" | "ctf-dashboard";

/** Opens the in-page reader (project write-up or resume). */
export function openDoc(key: DocKey) {
  window.dispatchEvent(new CustomEvent<DocKey>("open-doc", { detail: key }));
}

type DownloadsNs = { save: (r: { filename: string; data: Blob }) => Promise<unknown> } | null;
type ClaudeRuntime = { use: (name: string) => Promise<unknown> };

/** In the Claude artifact viewer, downloads go through its "downloads" capability. */
let downloadsNs: Promise<DownloadsNs> | null = null;
function getDownloads(): Promise<DownloadsNs> {
  const rt = (window as unknown as { claude?: ClaudeRuntime }).claude;
  if (!rt || typeof rt.use !== "function") return Promise.resolve(null);
  if (!downloadsNs) downloadsNs = rt.use("downloads").then((ns) => (ns as DownloadsNs) ?? null).catch(() => null);
  return downloadsNs;
}
// Ask early, so a click can save straight away.
setTimeout(() => void getDownloads(), 0);

let pdfBlob: Promise<Blob> | null = null;
function getPdf(): Promise<Blob> {
  if (!pdfBlob)
    pdfBlob = fetch(profile.resume)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.blob();
      })
      .then((b) => new Blob([b], { type: "application/pdf" }))
      .catch((e) => {
        pdfBlob = null;
        throw e;
      });
  return pdfBlob;
}

/**
 * Downloads the resume PDF: through the artifact viewer's downloads capability when
 * the page runs there, otherwise as a normal browser download. If both fail, it opens the PDF.
 */
export async function downloadResume() {
  const name = "Samira-Akram-Resume.pdf";
  try {
    const [blob, ns] = await Promise.all([getPdf(), getDownloads()]);
    if (ns) {
      try {
        await ns.save({ filename: name, data: blob });
        return;
      } catch (err) {
        const code = (err as { code?: string })?.code;
        if (code === "declined" || code === "rate_limited") return;
        // anything else: fall through to a normal download
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } catch {
    window.open(profile.resume, "_blank", "noopener");
  }
}

/** Opens an email to Samira asking for a live demo of a project. */
export function demoMailto(project: string) {
  const subject = `Live demo request: ${project}`;
  const body = `Hi Samira,\n\nI read about ${project} on your portfolio and would like to see a live demo.\n\nName:\nOrganization:\nGood times to meet:\n\nThanks!`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
