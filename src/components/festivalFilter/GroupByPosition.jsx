// utils/groupByPosition.js
export function groupFestivalsByPosition(festivals, tolerance = 0.00035) {
  const groups = [];

  festivals.forEach(f => {
    // Try to find an existing group with a close enough position
    let found = false;
    for (const group of groups) {
      const [lat, lng] = group[0].position;
      if (
        Math.abs(lat - f.position[0]) <= tolerance &&
        Math.abs(lng - f.position[1]) <= tolerance
      ) {
        group.push(f);
        found = true;
        break;
      }
    }
    if (!found) {
      groups.push([f]);
    }
  });

  // sort each group by date ascending
  groups.forEach(group => {
    group.sort((a, b) => new Date(a.date) - new Date(b.date));
  });

  return groups;
}
