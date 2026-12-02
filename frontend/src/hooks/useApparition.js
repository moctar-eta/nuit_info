import { useEffect, useRef, useState } from "react";

// Ajoute la classe "visible" quand l'élément entre dans l'écran (animation douce).
// Le CSS désactive l'animation si l'utilisateur préfère réduire les mouvements.
export function useApparition() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      el?.classList.add("visible");
      return;
    }
    const obs = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) {
        el.classList.add("visible");
        obs.disconnect();
      }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// Renvoie l'id de la section actuellement à l'écran (pour surligner le menu).
export function useSectionActive(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(entrees => {
      entrees.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" }); // bande au milieu de l'écran
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}
