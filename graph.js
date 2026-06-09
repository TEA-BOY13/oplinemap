window.findShortestPath = function(nodes, edges, startId, endId) {
  const distances = {};
  const previous = {};
  const visited = new Set();
  const adjacency = {};

  nodes.forEach(node => {
    adjacency[node.id] = [];
    distances[node.id] = Infinity;
    previous[node.id] = null;
  });

  edges.forEach(edge => {
    adjacency[edge.from].push({ id: edge.to, weight: edge.distance });
    adjacency[edge.to].push({ id: edge.from, weight: edge.distance });
  });

  distances[startId] = 0;
  const queue = [...nodes.map(node => node.id)];

  while (queue.length) {
    queue.sort((a, b) => distances[a] - distances[b]);
    const current = queue.shift();

    if (distances[current] === Infinity) break;
    if (current === endId) break;
    if (visited.has(current)) continue;

    visited.add(current);

    adjacency[current].forEach(neighbor => {
      const alt = distances[current] + neighbor.weight;
      if (alt < distances[neighbor.id]) {
        distances[neighbor.id] = alt;
        previous[neighbor.id] = current;
      }
    });
  }

  const path = [];
  let node = endId;

  while (node) {
    path.unshift(node);
    node = previous[node];
  }

  if (path.length === 0 || path[0] !== startId) {
    return { path: [], distance: Infinity };
  }

  return { path, distance: distances[endId] };
};
