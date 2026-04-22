import { useState, useCallback, useRef } from "react";

export function useColumnVisibility(storageKey, columns) {
  const buildDefaults = () => {
    const vis = {}, ord = [];
    columns.forEach(c => {
      vis[c.key] = c.defaultVisible !== false;
      ord.push(c.key);
    });
    return { vis, ord };
  };

  const load = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const { visibility, order } = JSON.parse(saved);
        const { vis: defVis, ord: defOrd } = buildDefaults();
        const mergedVis = { ...defVis, ...visibility };
        const savedKeys = new Set(order);
        const mergedOrd = [
          ...order.filter(k => columns.find(c => c.key === k)),
          ...defOrd.filter(k => !savedKeys.has(k)),
        ];
        return { visibility: mergedVis, order: mergedOrd };
      }
    } catch (_) {}
    return buildDefaults().vis !== undefined
      ? { visibility: buildDefaults().vis, order: buildDefaults().ord }
      : buildDefaults();
  };

  const initial = load();
  const [visibility, setVisibilityState] = useState(initial.visibility);
  const [order, setOrderState] = useState(initial.order);

  // Use refs so persist always has latest values without stale closures
  const visRef = useRef(visibility);
  const ordRef = useRef(order);

  const persist = (vis, ord) => {
    try { localStorage.setItem(storageKey, JSON.stringify({ visibility: vis, order: ord })); }
    catch (_) {}
  };

  const setVisibility = useCallback((vis) => {
    visRef.current = vis;
    setVisibilityState(vis);
    persist(vis, ordRef.current);
  }, [storageKey]);

  const setOrder = useCallback((ord) => {
    ordRef.current = ord;
    setOrderState(ord);
    persist(visRef.current, ord);
  }, [storageKey]);

  const visibleColumns = order
    .map(k => columns.find(c => c.key === k))
    .filter(c => c && visibility[c.key]);

  return { visibility, order, setVisibility, setOrder, visibleColumns };
}
