"use client";

import { ShieldAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return true;
  if (target instanceof HTMLElement && target.isContentEditable) return true;
  return Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
}

export function ContentProtection() {
  const [notice, setNotice] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const showNotice = () => {
      setNotice(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setNotice(false), 2200);
    };

    const enforceNoDragOnImages = (root: ParentNode = document) => {
      root.querySelectorAll("img").forEach((img) => {
        if (img.getAttribute("draggable") !== "false") {
          img.setAttribute("draggable", "false");
        }
      });
    };

    enforceNoDragOnImages();

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.tagName.toLowerCase() === "img") {
              node.setAttribute("draggable", "false");
            } else {
              enforceNoDragOnImages(node);
            }
          }
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const onContextMenu = (e: MouseEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      showNotice();
    };

    const onDragStart = (e: DragEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const onSelectStart = (e: Event) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const onCopyOrCut = (e: ClipboardEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      showNotice();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      // Block F12 and DevTools shortcuts
      if (
        e.key === "F12" ||
        (mod && e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
        (mod && (key === "u" || key === "s" || key === "p"))
      ) {
        e.preventDefault();
        showNotice();
        return;
      }

      // Block copy / cut / select-all outside form fields
      if (mod && (key === "c" || key === "x" || key === "a") && !isEditableTarget(e.target)) {
        e.preventDefault();
        showNotice();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("selectstart", onSelectStart);
    document.addEventListener("copy", onCopyOrCut);
    document.addEventListener("cut", onCopyOrCut);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      observer.disconnect();
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("selectstart", onSelectStart);
      document.removeEventListener("copy", onCopyOrCut);
      document.removeEventListener("cut", onCopyOrCut);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!notice) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-4 z-50 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-900/95 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur dark:bg-black/95 dark:text-gold-300"
    >
      <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
      Content is protected by AM Safe &amp; Locker Works.
    </div>
  );
}
