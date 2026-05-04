import { useRef, useEffect, useState } from "react";
import {
  TextField,
  Button,
  Box,
  Container,
  Stack,
  Alert,
  Typography,
} from "@mui/material";
import { MyLocation, Search } from "@mui/icons-material";
import getCurrentLocation from "../utils/location";
import NearbyPlaces from "./NearbyPlaces";

const AutoComplete = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [name, setName] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const autoCompleteRef = useRef();
  const inputRef = useRef();

  const handleSuccess = ({ latitude, longitude }) => {
    const locationString = `Current Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
    setInputValue(locationString);
    setLocation({ latitude, longitude });
    setName("Current Location");
  };

  const handleError = (errorMessage) => {
    setError("Error getting current location: " + errorMessage);
    console.error("Error getting current location:", errorMessage);
  };

  const getCurrentLocationHandler = () => {
    getCurrentLocation(handleSuccess, handleError);
  };

  useEffect(() => {
    const initAutocomplete = () => {
      if (!window.google?.maps?.places || !inputRef.current) return;

      autoCompleteRef.current = new window.google.maps.places.Autocomplete(
        inputRef.current,
        {
          fields: ["address_components", "geometry", "name", "formatted_address"],
          types: ["establishment", "geocode"],
        }
      );

      autoCompleteRef.current.addListener("place_changed", () => {
        const place = autoCompleteRef.current.getPlace();

        if (!place || !place.geometry) {
          setError("Please select a location from the dropdown suggestions");
          return;
        }

        const latitude = place.geometry.location.lat();
        const longitude = place.geometry.location.lng();
        setLocation({ latitude, longitude });
        setName(place.name || "Selected Location");
        setInputValue(place.formatted_address || place.name || "");
        setError(null);
      });
    };

    if (window.google?.maps?.places) {
      initAutocomplete();
    } else {
      window.addEventListener("load", initAutocomplete);
      return () => window.removeEventListener("load", initAutocomplete);
    }
  }, []);

  return (
    <Container maxWidth="md">
      <Box sx={{ pt: 4, pb: 2 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <Box
          sx={{
            background: "white",
            borderRadius: 3,
            p: { xs: 2.5, sm: 3.5 },
            boxShadow: "0 4px 24px rgba(26, 107, 74, 0.09)",
            border: "1px solid rgba(26, 107, 74, 0.09)",
          }}
        >
          <Typography
            variant="body2"
            sx={{
              mb: 2,
              fontWeight: 500,
              color: "text.secondary",
              fontSize: "0.875rem",
            }}
          >
            Enter an address, city, or use your current location to find nearby mosques
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              inputRef={inputRef}
              label="Search for a location"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g. London, UK or 123 Main St"
              fullWidth
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <Search sx={{ mr: 1, color: "text.secondary", fontSize: 20 }} />
                ),
              }}
            />
            <Button
              onClick={getCurrentLocationHandler}
              variant="contained"
              color="primary"
              startIcon={<MyLocation />}
              sx={{
                minWidth: { xs: "100%", sm: "190px" },
                height: "56px",
                whiteSpace: "nowrap",
                fontSize: "0.9rem",
              }}
            >
              Use My Location
            </Button>
          </Stack>
        </Box>
      </Box>

      {location && (
        <NearbyPlaces name={name} location={location} error={error} />
      )}
    </Container>
  );
};

export default AutoComplete;
