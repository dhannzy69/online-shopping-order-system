import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Divider
} from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PersonIcon from "@mui/icons-material/Person";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  return (
    <Box sx={{ p: 4, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
      {/* HEADER */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">
          Welcome back 👋
        </Typography>
        <Typography color="text.secondary">
          {email}
        </Typography>
      </Box>

      {/* STATS */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <ShoppingBagIcon color="primary" sx={{ fontSize: 40 }} />
              <Typography variant="h6" mt={1}>
                Total Orders
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                12
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <LocalShippingIcon color="success" sx={{ fontSize: 40 }} />
              <Typography variant="h6" mt={1}>
                Orders Delivered
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                9
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <FavoriteIcon color="error" sx={{ fontSize: 40 }} />
              <Typography variant="h6" mt={1}>
                Wishlist Items
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                5
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* PROFILE + ACTIONS */}
      <Grid container spacing={3} mt={1}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: "primary.main", width: 56, height: 56 }}>
                  <PersonIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">My Profile</Typography>
                  <Typography color="text.secondary">
                    Manage your account details
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate("/orders")}
              >
                View My Orders
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Quick Actions ⚡
              </Typography>

              <Button
                variant="outlined"
                fullWidth
                sx={{ mb: 1 }}
                onClick={() => navigate("/cart")}
              >
                Go to Cart
              </Button>

              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate("/")}
              >
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default UserDashboard;
