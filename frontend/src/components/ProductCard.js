import React from "react";
import { Card, CardContent, CardMedia, Typography, Button, CardActions } from "@mui/material";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => (
  <Card sx={{ maxWidth: 300, m: "auto", transition: "0.3s", "&:hover": { transform: "scale(1.05)" } }}>
    <CardMedia
      component="img"
      height="200"
      image={product.imageUrl || "https://via.placeholder.com/200"}
      alt={product.productName}
    />
    <CardContent>
      <Typography variant="h6" gutterBottom>{product.productName}</Typography>
      <Typography variant="body2" color="text.secondary">${product.price}</Typography>
      <Typography variant="body2" sx={{ mt: 1, height: 40, overflow: "hidden" }}>
        {product.description || "No description available."}
      </Typography>
    </CardContent>
    <CardActions>
      <Button component={Link} to={`/product/${product.productId}`} size="small" variant="contained" color="primary" fullWidth>
        View Details
      </Button>
    </CardActions>
  </Card>
);

export default ProductCard;
