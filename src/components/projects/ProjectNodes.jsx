import { useMemo, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Box } from "@mui/material";

import groups from "../../presets/projects.json" with { type: "json" };
import { pickProjectSpheres } from "../../geometry/pickProjectSpheres.js";

const projects = groups.flatMap((group) => group.projects);

// הכדורים ברשת שהם קישורים: לחיצה גוללת אל הכרטיס של הפרויקט

function ProjectNodes({ sphereTargets, networkProgress, hoveredSphereRef }) {
  const size = useThree((state) => state.size);

  // הקישורים פעילים רק כשהרשת כמעט הושלמה

  const [isReady, setIsReady] = useState(false);

  const picked = useMemo(
    () => pickProjectSpheres(sphereTargets, projects.length, size),
    [sphereTargets, size],
  );

  useFrame(() => setIsReady(networkProgress.current > 0.97));

  // מספר הכדור שהעכבר עליו. useSphereLift קורא אותו ומוציא את הכוכב אל המבקר.
  // הכוכב זז בקו ישר אל המצלמה, ולכן על המסך הוא נשאר מתחת לשם

  const setHovered = (sphere) => (hoveredSphereRef.current = sphere);

  return picked.map(({ position, sphere }, index) => (
    <Html key={projects[index].id} position={position} zIndexRange={[2, 1]}>
      <ProjectLink
        project={projects[index]}
        isReady={isReady}
        delay={index * 0.08}
        onEnter={() => setHovered(sphere)}
        onLeave={() => setHovered(-1)}
      />
    </Html>
  ));
}

function ProjectLink({ project, isReady, delay, onEnter, onLeave }) {
  function openProject(event) {
    event.preventDefault();

    document
      .getElementById(project.id)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <Box
      component="a"
      href={`#${project.id}`}
      onClick={openProject}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      sx={{
        // הנקודה (0, 0) היא מרכז הכדור, והטבעת ממורכזת עליו
        position: "absolute",
        left: -13,
        top: -13,
        display: "flex",
        alignItems: "center",
        gap: 1,
        color: "#F3E6CC",
        fontFamily: "Roboto, Helvetica, Arial, sans-serif",
        fontSize: 14,
        whiteSpace: "nowrap",
        textDecoration: "none",
        textShadow: "0 0 6px #0B1424, 0 0 12px #0B1424",
        opacity: isReady ? 1 : 0,
        visibility: isReady ? "visible" : "hidden",
        transition: `opacity 0.6s ${isReady ? delay : 0}s, visibility 0.6s`,
        "&:hover, &:focus-visible": { color: "#FFC875" },
        "&:hover .ring, &:focus-visible .ring": {
          transform: "scale(1.6)",
          bgcolor: "rgba(255, 200, 117, 0.25)",
        },
      }}
    >
      <Box
        className="ring"
        sx={{
          flex: "none",
          width: 26,
          height: 26,
          border: "1px solid #FFC875",
          borderRadius: "50%",
          transition: "transform 0.3s, background-color 0.3s",
        }}
      />
      {project.title}
    </Box>
  );
}

export { ProjectNodes };
