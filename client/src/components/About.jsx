import * as React from "react";
import {
  Stack,
  Box,
  Typography,
  Container,
  Card,
  CardMedia,
  Button,
  Dialog,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VerifiedIcon from "@mui/icons-material/Verified";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { visibleProjects } from "../data/projects";

// Each credential opens a small popup with its proof.
const credentials = [
  {
    id: "aws",
    label: "AWS Certified Cloud Practitioner",
    Icon: VerifiedIcon,
    image: "/assets/aws-cloud-practitioner-badge.png",
    imageAlt: "AWS Certified Cloud Practitioner badge",
    imageClass: "proof-badge",
    issuer: "Issued by Amazon Web Services",
    facts: [
      ["Issued", "August 14, 2024"],
      ["Valid until", "August 14, 2027"],
    ],
    link: {
      label: "Verify on Credly",
      href: "https://www.credly.com/badges/fded1785-70aa-4574-ac1f-d1b86619e15e",
    },
  },
  {
    id: "lpl",
    label: "LPL Financial Hackathon Winner",
    Icon: EmojiEventsIcon,
    image: "/assets/LPLWinScreen.jpeg",
    imageAlt:
      "LPL Financial closing ceremony slide naming Team 3, including Andrew Choo, as the Startup We’d Buy Tomorrow winner",
    imageClass: "proof-slide",
    issuer:
      "“Startup We’d Buy Tomorrow” award, LPL Financial University Hackathon, October 2026",
    facts: [],
    project: "revenuetwin",
  },
];

// Opens a project write-up the same way a shared ?project= link does.
const openProject = (slug) => {
  const url = new URL(window.location.href);
  url.searchParams.set("project", slug);
  url.hash = "";
  window.history.pushState({}, "", url);
  window.dispatchEvent(new PopStateEvent("popstate"));
};

function ProofDialog({ credential, onClose }) {
  if (!credential) return null;
  const project =
    credential.project &&
    visibleProjects.find(
      (p) => p.slug === credential.project && p.sections.length > 0
    );

  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth={false}
      aria-labelledby="proof-dialog-title"
      PaperProps={{
        className: `proof-dialog ${
          credential.imageClass === "proof-slide" ? "proof-dialog-wide" : ""
        }`,
      }}
    >
      <IconButton
        className="project-dialog-close"
        onClick={onClose}
        aria-label="Close"
      >
        <CloseIcon />
      </IconButton>
      <img
        className={credential.imageClass}
        src={credential.image}
        alt={credential.imageAlt}
      />
      <Typography
        className="proof-dialog-title"
        id="proof-dialog-title"
        component="h2"
      >
        {credential.label}
      </Typography>
      <p className="proof-dialog-issuer">{credential.issuer}</p>
      {credential.facts.length > 0 && (
        <dl className="proof-dialog-facts">
          {credential.facts.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      )}
      {credential.link && (
        <Button
          className="proof-dialog-button"
          variant="contained"
          href={credential.link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {credential.link.label}
        </Button>
      )}
      {project && (
        <Button
          className="proof-dialog-button"
          variant="contained"
          onClick={() => {
            onClose();
            openProject(project.slug);
          }}
        >
          See the {project.title} project
        </Button>
      )}
    </Dialog>
  );
}

export default function About() {
  const [openId, setOpenId] = React.useState(null);
  const openCredential = credentials.find((c) => c.id === openId);

  return (
    <>
      {/* Anchor tag for About */}
      <a className="about-anchor" id="About" href="/#">
        a
      </a>
      {/* Container for whole section */}
      <Box className="about">
        <Container className="about-layout">
          {/* Headshot card */}
          <Card className="about-photo" variant="outlined">
            <CardMedia
              component="img"
              src="/assets/headshot.webp"
              alt="Andy Choo"
            />
          </Card>

          {/* Stack for description for about me */}
          <Stack className="about-copy" direction="column">
            <Typography
              className="about-title"
              component="h1"
              variant="h1"
              align="left"
              gutterBottom
            >
              Hi, I'm Andy Choo
            </Typography>
            <Typography
              className="about-heading"
              variant="h3"
              align="left"
              paragraph
              gutterBottom
            >
              A{" "}
              <span className="about-heading-accent">software engineer</span>{" "}
              focused on cloud and AI.
            </Typography>
            <Typography
              className="about-description"
              variant="body1"
              align="left"
              paragraph
            >
              Outside of client work, I'm usually playing with my homelab
              server, collecting music, practicing guitar, playing golf, or
              pickleball.
            </Typography>
            <ul className="about-credentials">
              {credentials.map(({ id, label, Icon }) => (
                <li key={id}>
                  <button
                    className="about-credential"
                    type="button"
                    onClick={() => setOpenId(id)}
                  >
                    <Icon className="about-credential-icon" />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
            <Button
              className="about-projects-button"
              href="#Projects"
              variant="text"
            >
              View my work →
            </Button>
          </Stack>
        </Container>
      </Box>
      <ProofDialog
        credential={openCredential}
        onClose={() => setOpenId(null)}
      />
    </>
  );
}
