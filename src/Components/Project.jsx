import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Box,
    Container,
    Typography,
    Button,
    Stack,
    Chip,
    IconButton,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Projects from "../Utils/Projects";
import ThemeToggle from "./ThemeToggle";
import { mono } from "../theme";

const Project = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const project = Projects.find((p) => p.id === id);

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
    };

    if (!project) {
        return (
            <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
                <Container
                    maxWidth="sm"
                    sx={{
                        minHeight: "100vh",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                    }}
                >
                    <Typography variant="h4" gutterBottom sx={{ color: "text.primary" }}>
                        Project not found
                    </Typography>
                    <Button variant="outlined" onClick={() => navigate("/")} sx={{ mt: 2 }}>
                        Go to home
                    </Button>
                </Container>
            </Box>
        );
    }

    return (
        <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
            <Box
                component="header"
                sx={{
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    backdropFilter: "blur(10px)",
                    backgroundColor: isDark ? "rgba(11,15,25,0.75)" : "rgba(247,248,250,0.8)",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                }}
            >
                <Container maxWidth="md">
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ height: 64 }}>
                        <Button
                            startIcon={<ArrowBackIcon />}
                            onClick={() => navigate("/")}
                            sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}
                        >
                            Back
                        </Button>
                        <ThemeToggle />
                    </Stack>
                </Container>
            </Box>

            <Container maxWidth="md" sx={{ py: { xs: 5, sm: 8 } }}>
                {project.images?.length > 0 && (
                    <Box sx={{ mb: 4, borderRadius: "12px", overflow: "hidden" }}>
                        <Slider {...sliderSettings}>
                            {project.images.map((imgUrl, idx) => (
                                <Box key={idx} sx={{ px: 0 }}>
                                    <img
                                        src={imgUrl}
                                        alt={`Slide ${idx + 1}`}
                                        style={{ width: "100%", height: "360px", objectFit: "cover" }}
                                    />
                                </Box>
                            ))}
                        </Slider>
                    </Box>
                )}

                <Typography sx={{ fontFamily: mono, fontSize: 13, color: "primary.main", mb: 1 }}>
                    Project
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: 28, sm: 34 }, color: "text.primary", mb: 2 }}>
                    {project.fullName || project.name}
                </Typography>

                {project.tagline && (
                    <Typography sx={{ fontSize: 16, color: "text.secondary", mb: 3, maxWidth: 560 }}>
                        {project.tagline}
                    </Typography>
                )}

                {project.tech?.length > 0 && (
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 4 }}>
                        {project.tech.map((t) => (
                            <Chip
                                key={t}
                                label={t}
                                size="small"
                                sx={{
                                    fontFamily: mono,
                                    fontSize: 12,
                                    bgcolor: "background.paper",
                                    border: "1px solid",
                                    borderColor: "divider",
                                    color: "text.primary",
                                }}
                            />
                        ))}
                    </Stack>
                )}

                <Typography
                    sx={{
                        whiteSpace: "pre-line",
                        color: "text.secondary",
                        fontSize: 15,
                        lineHeight: 1.85,
                        mb: 4,
                    }}
                >
                    {project.description}
                </Typography>

                <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                    {project.github && (
                        <Button
                            variant="contained"
                            disableElevation
                            startIcon={<GitHubIcon />}
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                                "&:hover": { bgcolor: "primary.main", opacity: 0.9 },
                            }}
                        >
                            View code
                        </Button>
                    )}
                    {project.live && (
                        <Button
                            variant="outlined"
                            startIcon={<OpenInNewIcon />}
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{ borderColor: "divider", color: "text.primary", "&:hover": { borderColor: "primary.main" } }}
                        >
                            Live demo
                        </Button>
                    )}
                </Stack>
            </Container>
        </Box>
    );
};

export default Project;
