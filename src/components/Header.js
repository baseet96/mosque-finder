import { Typography, Container, Box } from "@mui/material";
import { Mosque } from "@mui/icons-material";

function Header() {
  return (
    <Box
      component="header"
      sx={{
        background: "linear-gradient(135deg, #0d3d28 0%, #1a6b4a 55%, #2a8058 100%)",
        color: "white",
        py: { xs: 5, sm: 7 },
        px: 2,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-40%",
          right: "-8%",
          width: "480px",
          height: "480px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.04)",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: "-50%",
          left: "-6%",
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.04)",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(8px)",
              mb: 0.5,
            }}
          >
            <Mosque sx={{ fontSize: 38, color: "#f0c94a" }} />
          </Box>

          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.5px",
              color: "white",
              fontSize: { xs: "2rem", sm: "2.75rem" },
              textShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            Mosque Finder
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              color: "rgba(255, 255, 255, 0.78)",
              fontWeight: 400,
              fontSize: { xs: "0.95rem", sm: "1.1rem" },
              maxWidth: 420,
            }}
          >
            Discover mosques near you, wherever you are
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Header;
