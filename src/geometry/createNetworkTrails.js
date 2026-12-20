// מחלק את חיבורי הרשת למסלולים רציפים, אחד לכל צלע.
// כמו ציור בעיפרון: הולכים מנוד לנוד עד שעוברים בכל החיבורים,
// ואז חותכים את הדרך לחלקים שווים

function createNetworkTrails(edges, trailCount) {
  // לכל נוד: רשימת החיבורים שלו

  const links = new Map();

  function addLink(from, to, edge) {
    if (!links.has(from)) links.set(from, []);

    links.get(from).push({ to, edge });
  }

  edges.forEach(([a, b], edge) => {
    addLink(a, b, edge);
    addLink(b, a, edge);
  });

  const unused = new Set(edges.keys());

  const hasUnused = (node) => links.get(node).some((l) => unused.has(l.edge));

  // הדרך הקצרה מנוד אל הנוד הקרוב שנשאר בו חיבור שלא ציירנו

  function findPath(start) {
    const queue = [[start]];
    const visited = new Set([start]);

    while (queue.length > 0) {
      const path = queue.shift();
      const last = path[path.length - 1];

      if (hasUnused(last)) return path.slice(1);

      links.get(last).forEach(({ to }) => {
        if (visited.has(to)) return;

        visited.add(to);
        queue.push([...path, to]);
      });
    }

    return [];
  }

  // ציור כל הרשת בקו אחד

  const walk = [edges[0][0]];

  while (unused.size > 0) {
    const current = walk[walk.length - 1];
    const next = links.get(current).find((l) => unused.has(l.edge));

    if (next) {
      unused.delete(next.edge);
      walk.push(next.to);
    } else {
      walk.push(...findPath(current));
    }
  }

  // חיתוך למסלולים. כל מסלול מתחיל בנוד שבו הקודם הסתיים

  const steps = walk.length - 1;

  return Array.from({ length: trailCount }, (_, i) =>
    walk.slice(
      Math.round((i * steps) / trailCount),
      Math.round(((i + 1) * steps) / trailCount) + 1,
    ),
  );
}

export { createNetworkTrails };
