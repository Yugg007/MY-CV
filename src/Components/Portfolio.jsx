import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Chip,
  IconButton,
  Stack,
  Divider,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import LeetCodeIcon from "@mui/icons-material/Code";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import SkillGroups from "../Utils/Skills";
import Projects from "../Utils/Projects";
import Experience from "../Utils/Experience";
import ThemeToggle from "./ThemeToggle";
import { mono } from "../theme";

// Edit these to point at your real profiles.
const CONFIG = {
  name: "Yogendra Jhala",
  initials: "YJ",
  role: "Full-Stack Software Engineer",
  github: "https://github.com/Yugg007",
  linkedin: "https://linkedin.com/in/yogendra-jhala",
  email: "mailto:yogendrajhala650@gmail.com",
  resume:
    "https://drive.google.com/file/d/1gQpPXaddNeKPJR7BKDM0INslBWjXdlnP/view",
  leetcode: "https://leetcode.com/u/yugg_007/",
};

const HERO_STATS = [
  { value: "3+ yrs", label: "experience" },
  { value: "1846+", label: "leetcode rating" },
  { value: "800+", label: "problems solved" },
];

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const yOffset = -72;
  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export default function Portfolio() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      {/* ---------- Navbar ---------- */}
      <Box
        component="header"
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          backdropFilter: "blur(10px)",
          backgroundColor: isDark
            ? "rgba(11,15,25,0.75)"
            : "rgba(247,248,250,0.8)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="md">
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ height: 64 }}
          >
            <Typography
              component="a"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("home");
              }}
              sx={{
                fontFamily: mono,
                fontWeight: 600,
                fontSize: 18,
                color: "primary.main",
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              {CONFIG.initials}.
            </Typography>

            {!isMobile && (
              <Stack direction="row" spacing={3.5}>
                {NAV_LINKS.map((link) => (
                  <Typography
                    key={link.id}
                    onClick={() => scrollToId(link.id)}
                    sx={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: "text.secondary",
                      cursor: "pointer",
                      position: "relative",
                      "&:hover": { color: "text.primary" },
                    }}
                  >
                    {link.label}
                  </Typography>
                ))}
              </Stack>
            )}

            <Stack direction="row" spacing={1.5} alignItems="center">
              <ThemeToggle />
              <Button
                variant="outlined"
                size="small"
                href={CONFIG.resume}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: { xs: "none", sm: "inline-flex" },
                  borderColor: "divider",
                  color: "text.primary",
                  py: "6px",
                  "&:hover": { borderColor: "primary.main" },
                }}
              >
                Resume
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ pt: 4 }}>
        {/* ---------- Hero ---------- */}
        <Box
          id="home"
          sx={{
            minHeight: "88vh",
            display: "flex",
            alignItems: "center",
            pt: 10,
            scrollMarginTop: "80px",
          }}
        >
          <Box sx={{ width: "100%" }}>
            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 3 }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    boxShadow: (t) =>
                      `0 0 0 4px ${t.palette.mode === "dark" ? "rgba(13,148,136,0.15)" : "rgba(13,148,136,0.12)"}`,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: mono,
                    fontSize: 13,
                    color: "text.secondary",
                    letterSpacing: 0.3,
                  }}
                >
                  Available for Opportunities
                </Typography>
              </Stack>
            </Motion.div>

            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              <Typography
                sx={{
                  fontFamily: mono,
                  fontSize: 15,
                  color: "text.secondary",
                  mb: 1,
                }}
              >
                Hi, My name is
              </Typography>
            </Motion.div>

            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: 40, sm: 52 },
                  color: "text.primary",
                  mb: 1,
                }}
              >
                {CONFIG.name}.
              </Typography>
            </Motion.div>

            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: 24, sm: 30 },
                  color: "text.secondary",
                  mb: 3,
                }}
              >
                I build scalable, fault-tolerant distributed systems.
              </Typography>
            </Motion.div>

            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
            >
              <Typography
                sx={{
                  color: "text.secondary",
                  fontSize: 16,
                  lineHeight: 1.75,
                  maxWidth: 520,
                  mb: 4,
                }}
              >
                NIT Trichy graduate and Software Engineer II at ICICI
                Prudential, building high-concurrency backend systems that
                scale. Open-source contributor via Google Summer of Code '23.
              </Typography>
            </Motion.div>

            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4.5}
            >
              <Stack
                direction="row"
                spacing={{ xs: 2.5, sm: 4 }}
                flexWrap="wrap"
                useFlexGap
                sx={{ mb: 4 }}
              >
                {HERO_STATS.map((stat) => (
                  <Box key={stat.label}>
                    <Typography
                      sx={{
                        fontSize: 20,
                        fontWeight: 700,
                        color: "text.primary",
                        lineHeight: 1.2,
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: mono,
                        fontSize: 11.5,
                        color: "text.secondary",
                        letterSpacing: 0.3,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Motion.div>

            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={5}
            >
              <Stack
                direction="row"
                spacing={2}
                flexWrap="wrap"
                useFlexGap
                sx={{ mb: 5 }}
              >
                <Button
                  variant="contained"
                  disableElevation
                  onClick={() => scrollToId("projects")}
                  sx={{
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    "&:hover": { bgcolor: "primary.main", opacity: 0.9 },
                  }}
                >
                  View projects
                </Button>
                <Button
                  variant="outlined"
                  href={CONFIG.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    borderColor: "divider",
                    color: "text.primary",
                    "&:hover": { borderColor: "primary.main" },
                  }}
                >
                  Download resume
                </Button>
              </Stack>
            </Motion.div>

            <Motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={6}
            >
              <Stack direction="row" spacing={1}>
                <IconButton
                  component="a"
                  href={CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <LinkedInIcon fontSize="small" />
                </IconButton>
                <IconButton
                  component="a"
                  href={CONFIG.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <LeetCodeIcon fontSize="small" />
                </IconButton>
                <IconButton
                  component="a"
                  href={CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <GitHubIcon fontSize="small" />
                </IconButton>
                <IconButton
                  component="a"
                  href={CONFIG.email}
                  aria-label="Email"
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <MailOutlineIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Motion.div>
          </Box>
        </Box>

        {/* ---------- Skills ---------- */}
        <Section id="skills" label="what I work with" title="Skills">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              columnGap: 5,
              rowGap: 4,
            }}
          >
            {SkillGroups.map((group, gi) => (
              <Motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: gi * 0.05 }}
              >
                <Typography
                  sx={{
                    fontFamily: mono,
                    fontSize: 12,
                    letterSpacing: 1,
                    color: "text.secondary",
                    textTransform: "uppercase",
                    mb: 1.5,
                  }}
                >
                  {group.category}
                </Typography>
                <Stack direction="row" flexWrap="wrap" useFlexGap gap={1}>
                  {group.items.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      size="small"
                      sx={{
                        fontSize: 13,
                        fontWeight: 500,
                        borderRadius: "16px",
                        bgcolor: group.accent
                          ? isDark
                            ? "rgba(13,148,136,0.12)"
                            : "rgba(13,148,136,0.08)"
                          : "background.paper",
                        color: group.accent ? "primary.main" : "text.primary",
                        border: "1px solid",
                        borderColor: group.accent ? "primary.main" : "divider",
                        transition:
                          "transform 0.2s ease, border-color 0.2s ease",
                        "&:hover": {
                          borderColor: "primary.main",
                          transform: "translateY(-2px)",
                        },
                      }}
                    />
                  ))}
                </Stack>
              </Motion.div>
            ))}
          </Box>
        </Section>

        {/* ---------- Experience ---------- */}
        <Section id="experience" label="Where I've been" title="Experience">
          <Box sx={{ position: "relative", pl: { xs: 3, sm: 4 } }}>
            <Box
              sx={{
                position: "absolute",
                left: { xs: 5, sm: 6 },
                top: 8,
                bottom: 8,
                width: "2px",
                bgcolor: "divider",
              }}
            />
            <Stack spacing={5}>
              {Experience.map((entry, i) => (
                <Motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  style={{ position: "relative" }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: { xs: -27, sm: -34 },
                      top: 4,
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      bgcolor: "background.default",
                      border: "2px solid",
                      borderColor: "primary.main",
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: mono,
                      fontSize: 12,
                      color: "primary.main",
                      mb: 0.5,
                    }}
                  >
                    {entry.period}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontSize: 17, color: "text.primary" }}
                  >
                    {entry.role}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 14, color: "text.secondary", mb: 1.25 }}
                  >
                    {entry.org}
                  </Typography>
                  <Stack spacing={0.5}>
                    {entry.points.map((point, pi) => (
                      <Typography
                        key={pi}
                        sx={{
                          fontSize: 14,
                          color: "text.secondary",
                          lineHeight: 1.7,
                          display: "flex",
                          gap: 1,
                        }}
                      >
                        <FiberManualRecordIcon
                          sx={{
                            fontSize: 5,
                            mt: "9px",
                            color: "text.secondary",
                            flexShrink: 0,
                          }}
                        />
                        {point}
                      </Typography>
                    ))}
                  </Stack>
                </Motion.div>
              ))}
            </Stack>
          </Box>
        </Section>

        {/* ---------- Projects ---------- */}
        <Section id="projects" label="What I've built" title="Projects">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            {Projects.map((project, i) => (
              <Motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                whileHover={{ y: -4 }}
                style={{
                  gridColumn:
                    project.featured && !isMobile ? "span 2" : "span 1",
                }}
              >
                <Box
                  component={Link}
                  to={`/project/${project.id}`}
                  sx={{
                    display: "block",
                    textDecoration: "none",
                    height: "100%",
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "12px",
                    p: 3,
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      borderColor: "primary.main",
                      boxShadow: isDark
                        ? "0 0 0 1px rgba(13,148,136,0.35)"
                        : "0 4px 16px rgba(13,148,136,0.12)",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    sx={{ mb: 1 }}
                  >
                    <Typography
                      variant="h6"
                      sx={{ fontSize: 17, color: "text.primary" }}
                    >
                      {project.name}
                    </Typography>
                    <ArrowOutwardIcon
                      sx={{ fontSize: 18, color: "primary.main" }}
                    />
                  </Stack>
                  <Typography
                    sx={{
                      fontSize: 13.5,
                      color: "text.secondary",
                      lineHeight: 1.65,
                      mb: 2,
                    }}
                  >
                    {project.tagline}
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {project.tech.slice(0, 5).map((t, ti) => (
                      <React.Fragment key={t}>
                        {ti > 0 && (
                          <Typography
                            sx={{ fontSize: 12, color: "text.secondary" }}
                          >
                            &middot;
                          </Typography>
                        )}
                        <Typography
                          sx={{
                            fontFamily: mono,
                            fontSize: 12,
                            color: "text.secondary",
                          }}
                        >
                          {t}
                        </Typography>
                      </React.Fragment>
                    ))}
                  </Stack>
                </Box>
              </Motion.div>
            ))}
          </Box>
        </Section>

        {/* ---------- Footer / Contact ---------- */}
        <Divider sx={{ mt: 4 }} />
        <Box sx={{ py: 6, textAlign: "center" }}>
          <Typography
            sx={{
              fontFamily: mono,
              fontSize: 13,
              color: "text.secondary",
              mb: 1,
            }}
          >
            Say Hello
          </Typography>
          <Typography
            component="a"
            href={CONFIG.email}
            sx={{
              fontSize: 20,
              fontWeight: 600,
              color: "text.primary",
              textDecoration: "none",
              "&:hover": { color: "primary.main" },
            }}
          >
            {CONFIG.email.replace("mailto:", "")}
          </Typography>
          <Typography sx={{ fontSize: 13, color: "text.secondary", mt: 4 }}>
            Built by {CONFIG.name} &middot; {new Date().getFullYear()}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

function Section({ id, label, title, children }) {
  return (
    <Box id={id} sx={{ py: { xs: 8, sm: 10 }, scrollMarginTop: "80px" }}>
      <Motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45 }}
      >
        <Typography
          sx={{ fontFamily: mono, fontSize: 13, color: "primary.main", mb: 1 }}
        >
          {label}
        </Typography>
        <Typography
          variant="h2"
          sx={{ fontSize: { xs: 26, sm: 30 }, color: "text.primary", mb: 4 }}
        >
          {title}
        </Typography>
      </Motion.div>
      {children}
    </Box>
  );
}
