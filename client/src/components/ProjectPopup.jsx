import React from "react";
import {
  Box,
  Button,
  Dialog,
  IconButton,
  Typography,
  useMediaQuery,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

// The Details popup for one project. All its text comes from data/projects.js.
export default function ProjectPopup({ project, onClose }) {
  // On phones the popup fills the whole screen
  const isPhone = useMediaQuery("(max-width:569px)");

  return (
    <Dialog
      open
      onClose={onClose}
      fullScreen={isPhone}
      fullWidth
      maxWidth={false}
      scroll="body"
      PaperProps={{ className: "project-dialog" }}
    >
      {/* Close button. The sticky bar keeps it on screen while scrolling. */}
      <div className="project-dialog-close-bar">
        <IconButton className="close-button" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </IconButton>
      </div>

      {/* Video if the project has one, otherwise the picture */}
      {project.previewUrl ? (
        <video
          className="project-dialog-media"
          src={project.previewUrl}
          poster={project.imageUrl}
          controls
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <img
          className="project-dialog-media"
          src={project.imageUrl}
          alt={project.title}
        />
      )}

      <Box className="project-dialog-body">
        <Typography className="project-dialog-title" variant="h3" component="h2">
          {project.title}
        </Typography>
        <Typography className="project-dialog-description" component="p">
          {project.description}
        </Typography>

        <Box className="project-dialog-actions">
          {project.demoUrl && (
            <Button href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Demo
            </Button>
          )}
          {project.sourceUrl && (
            <Button href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              Source
            </Button>
          )}
        </Box>

        {/* Facts list, e.g. ["Role", "Team lead"] */}
        <dl className="project-dialog-facts">
          {project.facts.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </React.Fragment>
          ))}
        </dl>

        {/* Write-up sections: a heading and its paragraphs */}
        {project.sections.map((section) => (
          <div className="project-dialog-section" key={section.heading}>
            <h3>{section.heading}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </Box>
    </Dialog>
  );
}
