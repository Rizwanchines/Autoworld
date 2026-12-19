// PHP-style shared slicing implemented with plain JavaScript fetch().
async function includePart(id, url) {
  const node = document.getElementById(id);
  if (!node) return;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Unable to load ${url}`);
    node.innerHTML = await res.text();
  } catch (err) {
    console.error(err);
    node.innerHTML = '<p class="component-warning">Please run this website using Live Server or a local HTTP server.</p>';
  }
}
document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([includePart("site-header","components/navbar.html"),includePart("site-footer","components/footer.html")]);
  const toggle=document.querySelector(".nav-toggle"), nav=document.querySelector(".nav");
  if(toggle&&nav) toggle.addEventListener("click",()=>nav.classList.toggle("is-open"));
  const current=location.pathname.split("/").pop()||"index.html";
  document.querySelectorAll(".nav a").forEach(a=>{if(a.getAttribute("href")===current)a.classList.add("current");});
});