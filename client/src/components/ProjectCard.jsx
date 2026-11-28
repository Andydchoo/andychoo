import React from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useInView } from "react-intersection-observer";

// play() starts the video. load() resets it, which shows the picture (poster) again.
function playVideo(video) {
  video.play().catch(() => {});
}

function stopVideo(video) {
  video.pause();
  video.load();
}

export default function ProjectCard({ project, onDetailsClick }) {
  // Computers play the preview video on hover. Phones can't hover,
  // so they play it while the card is on screen instead.
  const canHover = useMediaQuery("(hover: hover)");
  const { ref } = useInView({
    threshold: 0.8,
    skip: canHover || !project.previewUrl,
    onChange: (inView, entry) =>
      inView ? playVideo(entry.target) : stopVideo(entry.target),
  });

  return (
    <Card className="projects-card">
      {/* Picture, or a video that shows the picture until it plays */}
      {project.previewUrl ? (
        <video
          className="projects-card-media"
          ref={ref}
          src={project.previewUrl}
          poster={project.imageUrl}
          muted
          loop
          playsInline
          preload="none"
          onMouseEnter={(e) => canHover && playVideo(e.target)}
          onMouseLeave={(e) => canHover && stopVideo(e.target)}
        />
      ) : project.imageUrl ? (
        <CardMedia
          className="projects-card-media"
          component="img"
          image={project.imageUrl}
          alt={project.title}
        />
      ) : (
        <div className="projects-card-media" />
      )}

      <CardContent>
        <Typography className="projects-card-title" variant="h4" component="h3">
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

      {/* Buttons only show if the project has them */}
      <CardActions className="projects-card-actions">
        {project.sections.length > 0 && (
          <Button onClick={onDetailsClick}>Details</Button>
        )}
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
      </CardActions>
    </Card>
  );
}
