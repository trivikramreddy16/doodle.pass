const BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

async function parseError(res, fallback) {
  try {
    const data = await res.json();
    return data.error || fallback;
  } catch {
    return fallback;
  }
}

export async function fetchRandomDoodle(excludeIds = []) {
  const params = new URLSearchParams();
  if (excludeIds.length > 0) {
    params.set("exclude", excludeIds.join(","));
  }

  const query = params.toString();
  const url = `${BASE_URL}/api/doodles/random${query ? `?${query}` : ""}`;
  const res = await fetch(url);

  if (!res.ok) {
    const message = await parseError(res, "Could not load a doodle");
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  return data.doodle;
}

export async function submitDoodle(payload) {
  const formData = new FormData();

  if (payload instanceof Blob) {
    formData.append("doodle", payload, "doodle.png");
  } else if (payload?.blob instanceof Blob) {
    formData.append("doodle", payload.blob, "doodle.png");
  } else if (typeof payload === "string" && payload.startsWith("data:image")) {
    const blob = await (await fetch(payload)).blob();
    formData.append("doodle", blob, "doodle.png");
  } else {
    throw new Error("DrawingCanvas must pass a Blob or data URL to submit");
  }

  const res = await fetch(`${BASE_URL}/api/doodles`, {
    method: "POST",
    body: formData, // Do NOT set Content-Type manually; browser sets multipart boundary
  });

  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to send doodle"));
  }

  const data = await res.json();
  return data.doodle;
}

export async function reactToDoodle(id, type) {
  const res = await fetch(`${BASE_URL}/api/doodles/${id}/react`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type }),
  });

  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to send reaction"));
  }

  return res.json();
}

export async function reportDoodle(id) {
  const res = await fetch(`${BASE_URL}/api/doodles/${id}/report`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to report doodle"));
  }

  return res.json();
}

export async function fetchDoodleStats(signal) {
  try {
    const res = await fetch(`${BASE_URL}/api/doodles/stats`, { signal });
    if (!res.ok) return null;

    const data = await res.json();
    const count =
      typeof data?.total === "number"
        ? data.total
        : typeof data?.totalDoodles === "number"
          ? data.totalDoodles
          : null;
    return count;
  } catch (err) {
    if (err?.name === "AbortError") return null;
    return null;
  }
}
