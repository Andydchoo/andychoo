import * as React from "react";
import {
  Card,
  CardContent,
  Stack,
  Box,
  Typography,
  Container,
} from "@mui/material";
import "./Skills.css";

// Exported so StructuredData.jsx can list the same skills for search engines
export const skillGroups = [
  {
    title: "Cloud & Infrastructure",
    skills: [
      {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
      {
        name: "Terraform",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "Grafana",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg",
      },
      {
        name: "Prometheus",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg",
      },
      {
        name: "Proxmox",
        icon: "https://cdn.simpleicons.org/proxmox/E57000",
      },
      {
        name: "Splunk",
        icon: "https://cdn.simpleicons.org/splunk/000000",
      },
      {
        name: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
      },
    ],
  },
  {
    title: "AI & Back-end",
    skills: [
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Bedrock",
        icon: "https://cdn.jsdelivr.net/npm/aws-icons@3.2.0/icons/architecture-service/AmazonBedrock.svg",
      },
      {
        name: "Claude",
        icon: "https://cdn.simpleicons.org/claude/D97757",
      },
      {
        name: "SQLAlchemy",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlalchemy/sqlalchemy-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "Streamlit",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
      },
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        name: "C / C++",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      },
      {
        name: "Sanity",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sanity/sanity-original.svg",
      },
      {
        name: "Stripe",
        icon: "https://cdn.simpleicons.org/stripe/635BFF",
      },
    ],
  },
  {
    title: "Front-end & Mobile",
    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "Redux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
      },
      {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        name: "Material UI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
      },
      {
        name: "iOS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
      },
      {
        name: "Angular",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg",
      },
      {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
      {
        name: "jQuery",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg",
      },
    ],
  },
];

export default function Skills() {
  return (
    <>
      <a className="anchor" id="Skills" href="/#">
        a
      </a>
      <Card className="skills" elevation={4}>
        <Box className="skills-inner">
          <Container>
            <Typography
              className="section-title skills-title"
              component="h2"
              variant="h2"
              align="center"
              gutterBottom
            >
              Technical Skills
            </Typography>
            <Stack className="skills-list" direction="row">
              {skillGroups.map((group) => (
                <Card className="skills-card" elevation={3} key={group.title}>
                  <CardContent className="skills-card-content">
                    <Typography
                      className="skills-card-title"
                      gutterBottom
                      variant="h4"
                      component="h3"
                    >
                      {group.title}
                    </Typography>
                  </CardContent>
                  <Card className="skills-card-grid">
                    {group.skills.map((skill) => (
                      <div className="skills-card-item" key={skill.name}>
                        <img
                          className="skills-card-icon"
                          src={skill.icon}
                          alt=""
                        />
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </Card>
                </Card>
              ))}
            </Stack>
          </Container>
        </Box>
      </Card>
    </>
  );
}
