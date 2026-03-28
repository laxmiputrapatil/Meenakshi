import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  Grid,
  TextField,
  Divider,
} from "@mui/material";

const CaratRatti: React.FC = () => {
  const [values, setValues] = useState({
    carat: "",
    ratti: "",
    gram: "",
    milligram: "",
  });

  const convertFromCarat = (carat: number) => {
    setValues({
      carat: carat.toString(),
      ratti: (carat / 0.91).toFixed(2),
      gram: (carat * 0.2).toFixed(3),
      milligram: (carat * 200).toFixed(2),
    });
  };

  const convertFromRatti = (ratti: number) => {
    const carat = ratti * 0.91;
    setValues({
      carat: carat.toFixed(2),
      ratti: ratti.toString(),
      gram: (carat * 0.2).toFixed(3),
      milligram: (carat * 200).toFixed(2),
    });
  };

  const convertFromGram = (gram: number) => {
    const carat = gram / 0.2;
    setValues({
      carat: carat.toFixed(2),
      ratti: (carat / 0.91).toFixed(2),
      gram: gram.toString(),
      milligram: (gram * 1000).toFixed(2),
    });
  };

  const convertFromMilligram = (mg: number) => {
    const gram = mg / 1000;
    const carat = gram / 0.2;
    setValues({
      carat: carat.toFixed(2),
      ratti: (carat / 0.91).toFixed(2),
      gram: gram.toFixed(3),
      milligram: mg.toString(),
    });
  };

  const bracelets = [
    { name: "Red Coral Moonga", image: "https://cdn.shopify.com/s/files/1/0648/0514/2781/files/red-coral-moonga.webp?v=1726818043" },
    { name: "Ruby Manik", image: "https://cdn.shopify.com/s/files/1/0648/0514/2781/files/ruby-manik.webp?v=1726818043" },
    { name: "Pearl Moti", image: "https://cdn.shopify.com/s/files/1/0648/0514/2781/files/pearl-moti.webp?v=1726818043" },
    { name: "Blue Sapphire Neelam", image: "https://cdn.shopify.com/s/files/1/0648/0514/2781/files/blue-sapphire-neelam.webp?v=1726818043" },
    { name: "Emerald Panna", image: "https://cdn.shopify.com/s/files/1/0648/0514/2781/files/emerald-panna.webp?v=1726818043" },
    { name: "Yellow Sapphire Pukhraj", image: "https://cdn.shopify.com/s/files/1/0648/0514/2781/files/Yellow_Sapphire_Pukhraj.webp?v=1726818043" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", py: { xs: 6, md: 10 }, bgcolor: "#fdfdfd" }}>
      <Container maxWidth="xl">

        {/* TITLE */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, mb: 2, color: "primary.main" }}
          >
            Accurate Carat to Ratti Calculator
          </Typography>

          <Typography
            variant="h6"
            sx={{
              maxWidth: "800px",
              mx: "auto",
              color: "text.secondary",
              lineHeight: 1.6,
              fontWeight: 400
            }}
          >
            Convert Gemstone Weights Easily for Astrological and Jewelry Purposes
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* LEFT SIDE CALCULATOR */}
          <Grid item xs={12} md={8}>
            <Card sx={{ p: 5, borderRadius: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
              <Grid container spacing={4}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Carat (ct)"
                    variant="outlined"
                    value={values.carat}
                    onChange={(e) => convertFromCarat(parseFloat(e.target.value) || 0)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Ratti"
                    variant="outlined"
                    value={values.ratti}
                    onChange={(e) => convertFromRatti(parseFloat(e.target.value) || 0)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Gram (g)"
                    variant="outlined"
                    value={values.gram}
                    onChange={(e) => convertFromGram(parseFloat(e.target.value) || 0)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Milligram (mg)"
                    variant="outlined"
                    value={values.milligram}
                    onChange={(e) => convertFromMilligram(parseFloat(e.target.value) || 0)}
                  />
                </Grid>
              </Grid>
            </Card>

            {/* CONTENT SECTION ADDED BELOW CALCULATOR */}
            <Box sx={{ mt: 8, color: "text.primary" }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
                Understanding Carat and Ratti: A Brief Overview
              </Typography>
              <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8 }}>
                Gemstones are measured in various units depending on the region and the purpose. While the global jewelry industry standard is the <b>Carat</b>, Vedic astrology frequently utilizes the <b>Ratti</b>. Understanding the relationship between these two units is essential for anyone purchasing gemstones for planetary benefits.
              </Typography>

              <Divider sx={{ my: 4 }} />

              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    The History of Carat and Ratti
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.7, color: "text.secondary" }}>
                    The term 'Carat' originates from the carob seed, which was historically used to balance scales due to its uniform weight. Conversely, 'Ratti' is derived from the <i>Abrus precatorius</i> (Ratti seed), a traditional Indian unit of measurement used by goldsmiths and astrologers for centuries.
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    The Importance of Accurate Conversion
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.7, color: "text.secondary" }}>
                    In astrology, the weight of a gemstone is often prescribed specifically to the wearer's body weight. An error in conversion could lead to wearing a stone that is too light to be effective or too heavy, potentially causing an imbalance in energy.
                  </Typography>
                </Grid>
              </Grid>

              <Box sx={{ mt: 6, p: 4, bgcolor: "rgba(0,0,0,0.02)", borderRadius: 2 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  The Science Behind Gemstone Weights
                </Typography>
                <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                  Weight measurement in gemstones is a precise science. One Carat is exactly 200 milligrams. However, the conversion to Ratti can vary slightly by region (Sunari Ratti vs. Pakka Ratti). Our calculator uses the standard conversion where <b>1 Ratti ≈ 0.91 Carats</b> to ensure global accuracy.
                </Typography>
              </Box>

              <Box sx={{ mt: 6 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Factors Influencing Gemstone Weight
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  It is important to note that weight does not always equal size. Two gemstones of the same carat weight may look different in size due to their cut and depth.
                </Typography>
                
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  The Role of Density in Gemstone Weight
                </Typography>
                <Typography variant="body2" sx={{ mb: 4, lineHeight: 1.7, color: "text.secondary" }}>
                  Different gemstones have different specific gravities (densities). For example, a Ruby is denser than a Diamond. This means a 1-carat Ruby will physically appear smaller than a 1-carat Diamond because the same mass is packed into a smaller volume.
                </Typography>

                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  The Conversion Process: Carat to Ratti
                </Typography>
                <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                  To convert Carats to Ratti manually, you divide the Carat weight by 0.91. To convert Ratti back to Carats, you multiply by 0.91. Using our tool simplifies this process, providing instant results for Grams and Milligrams as well.
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* RIGHT SIDE GEMSTONES */}
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 3, borderRadius: 3, position: "sticky", top: 20 }}>
              <Typography
                variant="h5"
                align="center"
                sx={{ fontWeight: 700, mb: 3 }}
              >
                Our Top Selling Gemstones
              </Typography>

              <Grid container spacing={2}>
                {bracelets.map((item, index) => (
                  <Grid item xs={6} key={index}>
                    <Box
                      sx={{
                        p: 2,
                        textAlign: "center",
                        borderRadius: 2,
                        border: "1px solid #eee",
                        transition: "0.3s",
                        bgcolor: "white",
                        "&:hover": {
                          boxShadow: 3,
                          borderColor: "primary.main"
                        },
                      }}
                    >
                      <Box
                        component="img"
                        src={item.image}
                        alt={item.name}
                        sx={{
                          width: "80px",
                          height: "80px",
                          objectFit: "contain",
                          mb: 1,
                        }}
                      />
                      <Typography variant="body2" fontWeight={600} sx={{ fontSize: "0.75rem" }}>
                        {item.name}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CaratRatti;