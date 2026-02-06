import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  InputBase,
  Box,
  Button
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ cartCount = 0 }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth(); // ✅ FIX

  const params = new URLSearchParams(location.search);
  const [search, setSearch] = useState(params.get("search") || "");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    navigate(`/?search=${value}`);
  };

  return (
    <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            color: "white",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          MyStore
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "white",
            borderRadius: 1,
            px: 1,
            mr: 2,
            width: 260
          }}
        >
          <InputBase
            placeholder="Search products..."
            value={search}
            onChange={handleSearchChange}
            sx={{ ml: 1, flex: 1 }}
          />
          <SearchIcon color="action" />
        </Box>

        {/* NOT LOGGED IN */}
        {!user && (
          <>
            <Button component={Link} to="/login" sx={{ color: "white", mr: 1 }}>
              Login
            </Button>
            <Button component={Link} to="/register" sx={{ color: "white" }}>
              Register
            </Button>
            <Button component={Link} to="/user" sx={{ color: "white", ml: 1 }}>
  Dashboard
</Button>

          </>
        )}

        {/* ADMIN */}
        {user?.role === "ADMIN" && (
          <>
            <Button component={Link} to="/admin" sx={{ color: "white", mr: 1 }}>
              Admin
            </Button>
            <Button onClick={logout} sx={{ color: "white" }}>
              Logout
            </Button>
          </>
        )}

        {/* USER */}
        {user?.role === "USER" && (
          <>
            <IconButton component={Link} to="/cart" color="inherit">
              <Badge badgeContent={cartCount} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            <Button component={Link} to="/orders" sx={{ color: "white", ml: 1 }}>
              My Orders
            </Button>

            <Button onClick={logout} sx={{ color: "white", ml: 1 }}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
