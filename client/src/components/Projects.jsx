import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Dialog,
  Grid,
  Box,
  IconButton,
  Typography,
  Container,
  useMediaQuery,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { visibleProjects } from "../data/projects";

// The open project is kept in the address bar as ?project=<slug>,
// so each write-up has a link that can be shared.
const slugFromAddress = () =>
  new URLSearchParams(window.location.search).get("project");

function ProjectCard({ project, onOpen }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const canHover = useMediaQuery("(hover: hover)");
  const hasPreview = Boolean(project.previewUrl) && !reduceMotion;
  const hasDetails = project.sections.length > 0;

  const start = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    video.play().catch(() => setPlaying(false));
  }, []);

  const stop = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(false);
    video.pause();
    video.currentTime = 0;
  }, []);

  // Touch screens have no hover, so the preview plays while the card is on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (canHover || !hasPreview || !video || !("IntersectionObserver" in window)) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0.8 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [canHover, hasPreview, start, stop]);

  const overlays = (
    <>
      {hasPreview && (
        <video
          className={
            playing
              ? "projects-card-preview projects-card-preview-playing"
              : "projects-card-preview"
          }
          ref={videoRef}
          src={project.previewUrl}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
      {!project.ready && <span className="projects-card-draft">Draft</span>}
    </>
  );

  const main = (
    <>
      {project.imageUrl ? (
        <CardMedia
          className="projects-card-media"
          image={project.imageUrl}
          title={project.title}
        >
          {overlays}
        </CardMedia>
      ) : (
        <Box className="projects-card-media projects-card-placeholder">
          {overlays}
        </Box>
      )}
      <CardContent>
        <Typography
          className="projects-card-title"
          gutterBottom
          variant="h4"
          fontWeight="600"
          component="h3"
        >
          {project.title}
        </Typography>
        <Typography
          className="projects-card-description"
          variant="h6"
          component="p"
        >
          {project.description}
        </Typography>
      </CardContent>
    </>
  );

  return (
    <Card
      className="projects-card"
      onMouseEnter={canHover ? start : undefined}
      onMouseLeave={canHover ? stop : undefined}
    >
      {hasDetails ? (
        <CardActionArea
          className="projects-card-main"
          component="div"
          onClick={() => onOpen(project.slug)}
        >
          {main}
        </CardActionArea>
      ) : (
        <div className="projects-card-main">{main}</div>
      )}
      {(hasDetails || project.demoUrl || project.sourceUrl) && (
        <CardActions className="projects-card-actions">
          {hasDetails && (
            <Button
              size="small"
              color="primary"
              onClick={() => onOpen(project.slug)}
            >
              Details
            </Button>
          )}
          {project.demoUrl && (
            <Button
              size="small"
              color="primary"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Demo
            </Button>
          )}
          {project.sourceUrl && (
            <Button
              size="small"
              color="primary"
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  );
}

function ProjectDialog({ project, onClose }) {
  const fullScreen = useMediaQuery("(max-width:569px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [copied, setCopied] = useState(false);

  useEffect(() => setCopied(false), [project]);

  if (!project) return null;

  const copyLink = () => {
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => setCopied(true))
      .catch(() => setCopied(false));
  };

  return (
    <Dialog
      open
      onClose={onClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth={false}
      scroll="body"
      aria-labelledby="project-dialog-title"
      PaperProps={{ className: "project-dialog" }}
    >
      {/* Zero-height sticky bar keeps the close button in view while the write-up scrolls. */}
      <div className="project-dialog-close-bar">
        <IconButton
          className="project-dialog-close"
          onClick={onClose}
          aria-label="Close"
        >
          <CloseIcon />
        </IconButton>
      </div>

      {project.previewUrl ? (
        <video
          className="project-dialog-media"
          src={project.previewUrl}
          poster={project.imageUrl || undefined}
          controls
          muted
          loop
          playsInline
          autoPlay={!reduceMotion}
        />
      ) : (
        project.imageUrl && (
          <img
            className="project-dialog-media"
            src={project.imageUrl}
            alt={`Screenshot of ${project.title}`}
          />
        )
      )}

      <Box className="project-dialog-body">
        <Typography
          className="project-dialog-title"
          id="project-dialog-title"
          component="h2"
          variant="h3"
        >
          {project.title}
        </Typography>
        <Typography className="project-dialog-description" component="p">
          {project.description}
        </Typography>

        <Box className="project-dialog-actions">
          {project.demoUrl && (
            <Button
              color="primary"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Demo
            </Button>
          )}
          {project.sourceUrl && (
            <Button
              color="primary"
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source
            </Button>
          )}
          <Button color="primary" onClick={copyLink}>
            {copied ? "Link copied" : "Copy link"}
          </Button>
        </Box>

        {!project.ready && (
          <p className="project-dialog-draft">
            Draft. This project stays off the live site until “ready” is set to
            true in src/data/projects.js.
          </p>
        )}
        {project.ready && project.writeupReady === false && (
          <p className="project-dialog-draft">
            Draft write-up. The card is live, but this write-up stays off the
            live site until “writeupReady” is set to true in
            src/data/projects.js.
          </p>
        )}

        {project.facts.length > 0 && (
          <dl className="project-dialog-facts">
            {project.facts.map(([label, value]) => (
              <React.Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </React.Fragment>
            ))}
          </dl>
        )}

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

export default function Projects() {
  const [openSlug, setOpenSlug] = useState(slugFromAddress);
  const openedHere = useRef(false);

  useEffect(() => {
    const onNavigate = () => setOpenSlug(slugFromAddress());
    window.addEventListener("popstate", onNavigate);
    return () => window.removeEventListener("popstate", onNavigate);
  }, []);

  const open = useCallback((slug) => {
    const url = new URL(window.location.href);
    url.searchParams.set("project", slug);
    url.hash = "";
    window.history.pushState({}, "", url);
    openedHere.current = true;
    setOpenSlug(slug);
  }, []);

  const close = useCallback(() => {
    if (openedHere.current) {
      // Going back removes ?project from the address and closes the popup.
      openedHere.current = false;
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState({}, "", url);
    setOpenSlug(null);
  }, []);

  const openProject = visibleProjects.find(
    (project) => project.slug === openSlug && project.sections.length > 0
  );

  return (
    <>
      <a className="projects-anchor" id="Projects" href="/#">
        a
      </a>
      <Box className="projects">
        <Container>
          <Typography
            className="projects-title"
            component="h2"
            variant="h2"
            fontWeight="600"
            align="center"
            gutterBottom
          >
            Projects
          </Typography>
          <Grid className="projects-grid" container spacing={3} align="center">
            {visibleProjects.map((project) => (
              <Grid
                className="projects-grid-item"
                item
                xs={12}
                key={project.slug}
              >
                <ProjectCard project={project} onOpen={open} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <ProjectDialog project={openProject} onClose={close} />
    </>
  );
}
