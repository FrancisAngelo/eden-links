(async () => {
  const SB = "https://ftkxolxbaqnviniriuaw.supabase.co", KEY = "sb_publishable_HxkS1796hUr5Bthkt4wjNA_0NwZ4FqJ";
  const m = document.getElementById("m");
  const code = (location.pathname.match(/^\/([a-z0-9-]{3,40})\/?$/i) || [])[1] || "";
  let v = "";
  try { v = localStorage.getItem("el_v") || (Math.random().toString(36).slice(2) + Date.now().toString(36)); localStorage.setItem("el_v", v); } catch (e) {}
  try {
    if (!code) throw 0;
    const r = await fetch(SB + "/rest/v1/rpc/hub_track", { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_code: code.toLowerCase(), p_visitor: v }) });
    const url = r.ok ? await r.json() : null;
    let ok = false; try { ok = new URL(url).protocol === "https:"; } catch (e) {}
    if (ok) location.replace(url); else m.textContent = "This link isn't active anymore.";
  } catch (e) { m.textContent = "This link isn't active anymore."; }
})();
