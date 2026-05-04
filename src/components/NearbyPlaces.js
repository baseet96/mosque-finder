import React, { useState, useEffect } from "react";
import { searchNearby } from "../services/searchNearby";
import {
  Typography,
  Box,
  Grid,
  CircularProgress,
  Alert,
  Chip,
} from "@mui/material";
import { LocationOn, MosqueOutlined } from "@mui/icons-material";
import PlaceCard from "./PlaceCard";

const NearbyPlaces = ({ location, name, error: parentError }) => {
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [error, setError] = useState(parentError);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!location) return;

    const fetchPlaces = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await searchNearby(location);
        setNearbyPlaces(result.places || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, [location]);

  return (
    <Box sx={{ mt: 1, pb: 8 }}>
      {/* Location badge */}
      {location && (
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            mb: 3,
            px: 2,
            py: 1,
            borderRadius: "100px",
            background: "rgba(26, 107, 74, 0.07)",
            border: "1px solid rgba(26, 107, 74, 0.12)",
          }}
        >
          <LocationOn sx={{ fontSize: 16, color: "primary.main" }} />
          <Typography
            variant="body2"
            sx={{ fontWeight: 600, color: "primary.main" }}
          >
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ ml: 0.25 }}>
            &middot; {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
          </Typography>
        </Box>
      )}

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Loading */}
      {loading && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 8,
            gap: 2.5,
          }}
        >
          <CircularProgress size={44} thickness={4} />
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            Searching for mosques nearby...
          </Typography>
        </Box>
      )}

      {/* Results */}
      {!loading && nearbyPlaces.length > 0 && (
        <>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 3,
              flexWrap: "wrap",
            }}
          >
            <MosqueOutlined sx={{ color: "primary.main", fontSize: 24 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
              Nearby Mosques
            </Typography>
            <Chip
              label={`${nearbyPlaces.length} found`}
              size="small"
              sx={{
                backgroundColor: "rgba(26, 107, 74, 0.1)",
                color: "primary.main",
                fontWeight: 600,
                fontSize: "0.78rem",
              }}
            />
          </Box>

          <Grid container spacing={3}>
            {nearbyPlaces.map((place, index) => (
              <PlaceCard key={place.id || index} place={place} />
            ))}
          </Grid>
        </>
      )}

      {/* No results */}
      {!loading && !error && nearbyPlaces.length === 0 && location && (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            px: 3,
            background: "white",
            borderRadius: 3,
            border: "1px solid rgba(26, 107, 74, 0.08)",
          }}
        >
          <MosqueOutlined
            sx={{ fontSize: 48, color: "rgba(26, 107, 74, 0.25)", mb: 2 }}
          />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No mosques found nearby
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try searching a different location or a broader area.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default NearbyPlaces;
