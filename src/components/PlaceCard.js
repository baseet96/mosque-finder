import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Box,
  Chip,
} from "@mui/material";
import { LocationOn, Star } from "@mui/icons-material";
import { getPhotoUrl } from "../utils/photoHelper";

const PlaceCard = ({ place }) => {
  return (
    <Grid item xs={12} sm={6} md={4}>
      <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <CardMedia
          component="img"
          height="190"
          image={getPhotoUrl(place)}
          alt={place.displayName?.text || "Mosque"}
          sx={{ objectFit: "cover" }}
        />
        <CardContent
          sx={{
            flexGrow: 1,
            p: 2.5,
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              lineHeight: 1.3,
              fontSize: "1rem",
              color: "text.primary",
            }}
          >
            {place.displayName?.text}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 0.5 }}>
            <LocationOn
              sx={{
                fontSize: 15,
                color: "text.secondary",
                mt: "3px",
                flexShrink: 0,
              }}
            />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ lineHeight: 1.45, fontSize: "0.8rem" }}
            >
              {place.formattedAddress}
            </Typography>
          </Box>

          {place.rating && (
            <Box sx={{ mt: "auto", pt: 0.5 }}>
              <Chip
                icon={<Star sx={{ fontSize: "14px !important", color: "#b8891a !important" }} />}
                label={
                  `${place.rating}${place.userRatingCount
                    ? `  ·  ${place.userRatingCount.toLocaleString()} reviews`
                    : ""
                  }`
                }
                size="small"
                sx={{
                  backgroundColor: "rgba(201, 162, 39, 0.10)",
                  color: "#9a7012",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  border: "1px solid rgba(201, 162, 39, 0.22)",
                  "& .MuiChip-icon": { color: "#c9a227" },
                }}
              />
            </Box>
          )}
        </CardContent>
      </Card>
    </Grid>
  );
};

export default PlaceCard;
