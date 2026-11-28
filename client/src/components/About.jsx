import React, { useState } from "react";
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
import "./About.css";

// Each credential opens a small popup with its proof.
// wide: true gives the popup room for a wide picture.
const credentials = [
  {
    label: "AWS Certified Cloud Practitioner",
    icon: <VerifiedIcon />,
    image: "/assets/aws-cloud-practitioner-badge.png",
    imageAlt: "AWS Certified Cloud Practitioner badge",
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
    label: "LPL Financial Hackathon Winner",
    icon: <EmojiEventsIcon />,
    image: "/assets/LPLWinScreen.jpeg",
    imageAlt:
      "LPL Financial closing ceremony slide naming Team 3, including Andrew Choo, as the Startup We’d Buy Tomorrow winner",
    wide: true,
    issuer:
      "“Startup We’d Buy Tomorrow” award, LPL Financial University Hackathon, October 2026",
    facts: [],
    link: {
      label: "Try the RevenueTwin demo",
      href: "https://revenuetwin.streamlit.app/",
    },
  },
];

// Popup showing one credential's proof
function CredentialPopup({ credential, onClose }) {
  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth={false}
      PaperProps={{
        className: credential.wide ? "proof-dialog proof-dialog-wide" : "proof-dialog",
      }}
    >
      <IconButton className="close-button" onClick={onClose} aria-label="Close">
        <CloseIcon />
      </IconButton>
      <img
        className={credential.wide ? "proof-slide" : "proof-badge"}
        src={credential.image}
        alt={credential.imageAlt}
      />
      <Typography className="proof-dialog-title" component="h2">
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
      <Button
        className="proof-dialog-button"
        variant="contained"
        href={credential.link.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {credential.link.label}
      </Button>
    </Dialog>
  );
}

export default function About() {
  // The credential whose popup is open, or null when it's closed
  const [openCredential, setOpenCredential] = useState(null);

  return (
    <>
      {/* Anchor tag for About */}
      <a className="anchor" id="About" href="/#">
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
              {credentials.map((credential) => (
                <li key={credential.label}>
                  <button
                    className="about-credential"
                    type="button"
                    onClick={() => setOpenCredential(credential)}
                  >
                    {credential.icon}
                    <span>{credential.label}</span>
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
      {openCredential && (
        <CredentialPopup
          credential={openCredential}
          onClose={() => setOpenCredential(null)}
        />
      )}
    </>
  );
}
