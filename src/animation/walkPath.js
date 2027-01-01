// מסלול ההליכה של אדם אחד, בצורת מסלול ריצה:
// קו ישר, פנייה של חצי עיגול, קו ישר חזרה, ועוד פנייה אל נקודת ההתחלה.
// הערכים מגיעים מ-people שב-JSON:
// position = תחילת הקו הישר, rotation = הכיוון שלו,
// walkLength = אורך הקו במטרים, turnRadius = רדיוס הפנייה (מינוס פונה לצד השני)

// צעדים קדימה בקו ישר, מנקודה ובכיוון מסוים

function goStraight({ x, z, angle }, distance) {
  return {
    x: x + Math.sin(angle) * distance,
    z: z + Math.cos(angle) * distance,
    angle,
  };
}

// הליכה על קשת. turn = כמה הסתובבנו, ברדיאנים

function goAround({ x, z, angle }, radius, turn) {
  const newAngle = angle + turn;

  return {
    x: x + radius * (Math.cos(angle) - Math.cos(newAngle)),
    z: z + radius * (Math.sin(newAngle) - Math.sin(angle)),
    angle: newAngle,
  };
}

// אורך של סיבוב שלם, הלוך וחזור

function getPathLength({ walkLength, turnRadius }) {
  return 2 * (walkLength + Math.PI * Math.abs(turnRadius));
}

// איפה האדם נמצא, ולאן הוא פונה, אחרי שהלך מרחק מסוים

function getWalkPoint(person, distance) {
  const { position, rotation, walkLength, turnRadius } = person;

  const halfWay = getPathLength(person) / 2;
  const halfTurn = Math.PI * Math.sign(turnRadius);

  let start = { x: position[0], z: position[2], angle: rotation };
  let walked = distance % (halfWay * 2);

  // החצי השני של המסלול מתחיל אחרי הקו הישר והפנייה הראשונה

  if (walked >= halfWay) {
    start = goAround(goStraight(start, walkLength), turnRadius, halfTurn);
    walked -= halfWay;
  }

  if (walked <= walkLength) return goStraight(start, walked);

  return goAround(
    goStraight(start, walkLength),
    turnRadius,
    (walked - walkLength) / turnRadius,
  );
}

export { getPathLength, getWalkPoint };
