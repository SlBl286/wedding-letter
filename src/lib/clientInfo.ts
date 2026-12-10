export function extractClientIp(headers: Headers): string {
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return "";
}

function isPrivateOrLocalIp(ip: string): boolean {
  if (!ip) return true;
  const normalized = ip.replace(/^::ffff:/, "");
  return (
    normalized === "::1" ||
    normalized === "127.0.0.1" ||
    normalized.startsWith("10.") ||
    normalized.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(normalized) ||
    normalized.startsWith("fc") ||
    normalized.startsWith("fd")
  );
}

export function parseDeviceInfo(userAgent: string): string {
  if (!userAgent) return "Không rõ thiết bị";

  let os = "Thiết bị khác";
  if (/iPhone/i.test(userAgent)) {
    os = "iPhone (iOS)";
  } else if (/iPad/i.test(userAgent)) {
    os = "iPad (iPadOS)";
  } else if (/Android/i.test(userAgent)) {
    const modelMatch = userAgent.match(/Android [^;)]+;\s*([^;)]+)/i);
    const model = modelMatch?.[1]?.replace(/\s*Build\/.*$/i, "").trim();
    os =
      model && !/^K$/i.test(model) && model.length <= 28
        ? `Android (${model})`
        : "Android";
  } else if (/Windows NT/i.test(userAgent)) {
    os = "Windows";
  } else if (/Macintosh|Mac OS X/i.test(userAgent)) {
    os = "macOS";
  } else if (/Linux/i.test(userAgent)) {
    os = "Linux";
  }

  let browser = "Trình duyệt";
  if (/Zalo/i.test(userAgent)) {
    browser = "Zalo";
  } else if (/FBAN|FBAV|FB_IAB/i.test(userAgent)) {
    browser = "Facebook";
  } else if (/Messenger|Orca-Android/i.test(userAgent)) {
    browser = "Messenger";
  } else if (/BytedanceWebview|musical_ly|TikTok/i.test(userAgent)) {
    browser = "TikTok";
  } else if (/Instagram/i.test(userAgent)) {
    browser = "Instagram";
  } else if (/EdgA?|EdgiOS/i.test(userAgent)) {
    browser = "Edge";
  } else if (/CriOS|Chrome/i.test(userAgent) && !/OPR|Opera/i.test(userAgent)) {
    browser = "Chrome";
  } else if (/FxiOS|Firefox/i.test(userAgent)) {
    browser = "Firefox";
  } else if (/Safari/i.test(userAgent)) {
    browser = "Safari";
  }

  return `${os} · ${browser}`;
}

function decodeHeaderValue(value: string | null): string {
  if (!value) return "";
  try {
    return decodeURIComponent(value).trim();
  } catch {
    return value.trim();
  }
}

export async function resolveLocation(
  headers: Headers,
  ip: string
): Promise<string> {
  const cfCity = decodeHeaderValue(headers.get("cf-ipcity"));
  const cfRegion = decodeHeaderValue(headers.get("cf-region"));
  const cfCountry = decodeHeaderValue(headers.get("cf-ipcountry"));

  if (cfCity) {
    return [cfCity, cfRegion && cfRegion !== cfCity ? cfRegion : "", cfCountry]
      .filter(Boolean)
      .join(", ");
  }

  if (isPrivateOrLocalIp(ip)) {
    return cfCountry && cfCountry !== "XX" ? cfCountry : "Localhost";
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = (await res.json()) as {
        success?: boolean;
        city?: string;
        region?: string;
        country?: string;
      };
      if (data.success) {
        const parts = [
          data.city,
          data.region && data.region !== data.city ? data.region : "",
          data.country,
        ].filter(Boolean);
        if (parts.length > 0) {
          return parts.join(", ");
        }
      }
    }
  } catch {
    // Ignore geolocation lookup timeout or network errors
  }

  return cfCountry && cfCountry !== "XX" ? cfCountry : "";
}
