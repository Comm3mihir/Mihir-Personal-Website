"use client";
import { useEffect, useRef } from "react";
import { mountPortrait } from "./renderPortrait";

type Battery = EventTarget & {
  level: number;
  charging: boolean;
  chargingTime: number;
};
function platform() {
  const ua = navigator.userAgent;
  const hints = (
    navigator as Navigator & {
      userAgentData?: { platform: string; brands: { brand: string }[] };
    }
  ).userAgentData;
  const match = ua.match(
    /(EdgA?|EdgiOS|OPR|Firefox|FxiOS|CriOS|Chrome|Safari)\//,
  );
  const aliases: Record<string, string> = {
    Edg: "Edge",
    EdgA: "Edge",
    EdgiOS: "Edge",
    OPR: "Opera",
    FxiOS: "Firefox",
    CriOS: "Chrome",
  };
  const browser =
    hints?.brands.find((b) => /Chrome|Edge|Opera/.test(b.brand))?.brand ||
    (match ? aliases[match[1]] || match[1] : "—");
  const system =
    hints?.platform ||
    (/Android/.test(ua)
      ? "Android"
      : /iPad|iPhone|iPod/.test(ua)
        ? "iOS"
        : /Windows/.test(ua)
          ? "Windows"
          : /CrOS/.test(ua)
            ? "ChromeOS"
            : /Macintosh/.test(ua)
              ? "macOS"
              : /Linux/.test(ua)
                ? "Linux"
                : "—");
  return browser + " / " + system;
}
export default function Portrait() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = frame.current!;
    const controller = new AbortController();
    const { signal } = controller;
    function write(id: string, text: string) {
      root.querySelectorAll('[data-readout="' + id + '"]').forEach((el) => {
        if (el.textContent !== text) el.textContent = text;
      });
    }
    const face = mountPortrait(root.querySelector("canvas")!, signal);
    write("platform", platform());
    write(
      "ref",
      document.referrer ? new URL(document.referrer).hostname || "—" : "—",
    );
    const battery = (
      navigator as Navigator & { getBattery?: () => Promise<Battery> }
    ).getBattery?.();
    battery
      ?.then((b) => {
        if (signal.aborted) return;
        function charge() {
          write(
            "power",
            b.level === 1 && b.charging && b.chargingTime === 0
              ? "—"
              : Math.round(b.level * 100) +
                  "% · " +
                  (b.charging ? "charging" : "discharging"),
          );
        }
        charge();
        for (const event of [
          "levelchange",
          "chargingchange",
          "chargingtimechange",
        ])
          b.addEventListener(event, charge, { signal });
      })
      .catch(() => {});
    function tick() {
      write("time", new Date().toTimeString().slice(0, 8));
      const s = Math.floor(performance.now() / 1000);
      write(
        "elapsed",
        [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
          .map((n) => String(n).padStart(2, "0"))
          .join(":"),
      );
      write("screen", screen.width + " × " + screen.height);
      write("network", navigator.onLine ? "online" : "offline");
      progress();
    }
    function progress() {
      const range = document.documentElement.scrollHeight - innerHeight;
      write(
        "scroll",
        Math.min(
          100,
          Math.max(0, Math.round((scrollY * 100) / Math.max(1, range))),
        ) + "%",
      );
    }
    window.addEventListener(
      "pointermove",
      (e) => {
        write("cursor", Math.round(e.clientX) + " / " + Math.round(e.clientY));
        face.look(
          (e.clientX / innerWidth) * 2 - 1,
          (e.clientY / innerHeight) * 2 - 1,
        );
      },
      { signal, passive: true },
    );
    function reset() {
      face.look(0, 0);
      write("cursor", "—");
    }
    document.documentElement.addEventListener("pointerleave", reset, {
      signal,
    });
    window.addEventListener("blur", reset, { signal });
    window.addEventListener(
      "pointerup",
      (e) => {
        if (e.pointerType !== "mouse") reset();
      },
      { signal },
    );
    window.addEventListener("scroll", progress, { signal, passive: true });
    for (const event of ["online", "offline", "resize"])
      window.addEventListener(event, tick, { signal });
    const timer = setInterval(tick, 1000);
    tick();
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);
  return (
    <div className="portrait" ref={frame}>
      <canvas aria-hidden="true" />
      <div className="eye-band">
        {[
          [
            ["platform", ""],
            ["screen", "screen"],
          ],
          [
            ["time", "local"],
            ["cursor", "xy"],
            ["scroll", "scroll"],
          ],
          [
            ["network", "network"],
            ["power", "battery"],
          ],
          [
            ["elapsed", "session"],
            ["ref", "via"],
          ],
        ].map((group) => (
          <div className="signal-line" key={group[0][0]}>
            {[-1, 0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy !== 0} className="signal-copy">
                {group.map(([id, label]) => (
                  <span key={id}>
                    {label && label + " "}
                    <strong data-readout={id}>—</strong>
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
