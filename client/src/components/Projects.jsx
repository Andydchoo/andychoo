import React, { useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectPopup from "./ProjectPopup";
import "./Projects.css";

export default function Projects() {
  // The project whose Details popup is open, or null when it's closed
  const [openProject, setOpenProject] = useState(null);

  // Projects with hidden: true in data/projects.js don't show
  const shownProjects = projects.filter((project) => !project.hidden);

  return (
    <>
      {/* Anchor tag for Projects */}
      <a className="anchor" id="Projects" href="/#">
        a
      </a>
      <Box className="projects">
        <Container>
          <Typography
            className="section-title"
            component="h2"
            variant="h2"
            align="center"
            gutterBottom
          >
            Projects
          </Typography>
          <Grid className="projects-grid" container spacing={3}>
            {shownProjects.map((project) => (
              <Grid className="projects-grid-item" item xs={12} key={project.title}>
                <ProjectCard
                  project={project}
                  onDetailsClick={() => setOpenProject(project)}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {openProject && (
        <ProjectPopup project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </>
  );
}
