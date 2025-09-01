import { Box, IconButton, useTheme, useMediaQuery, Container, InputBase, Paper } from "@mui/material";
import { useContext } from "react";
import { ColorModeContext, tokens } from "../../theme";
import { useSidebar } from "../../context/SidebarContext";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchIcon from "@mui/icons-material/Search";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";

const Topbar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const colorMode = useContext(ColorModeContext);
  const { toggleMobile } = useSidebar();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: (t) => t.zIndex.appBar,
        backdropFilter: { md: "saturate(120%) blur(6px)" },
        backgroundColor: {
          xs: colors.primary[400],
          md: theme.palette.mode === "dark" ? "rgba(15,15,20,0.8)" : "rgba(255,255,255,0.6)",
        },
        borderBottom: `1px solid ${colors.primary[500]}`,
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2 } }}>
        <Box py={{ xs: 1, md: 1.5 }} display="flex" alignItems="center" justifyContent="space-between" gap={2}>
          {/* LEFT: Mobile hamburger + Search */}
          <Box display="flex" alignItems="center" gap={1.25} flexGrow={1}>
            {isSmDown && (
              <IconButton onClick={toggleMobile} sx={{ p: 1.0 }}>
                <MenuOutlinedIcon />
              </IconButton>
            )}
            <Paper
              elevation={0}
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: colors.primary[400],
                borderRadius: "8px",
                px: 1,
                py: 0.5,
                width: { xs: "100%", sm: 360, md: 440, xl: 560 },
                border: `1px solid ${colors.primary[500]}`,
              }}
            >
              <InputBase sx={{ ml: 1, flex: 1, fontSize: { xs: 14, md: 15 }, py: 0.5 }} placeholder="Search" />
              <IconButton type="button" sx={{ p: 1.0 }}>
                <SearchIcon />
              </IconButton>
            </Paper>
          </Box>

          {/* RIGHT: Actions */}
          <Box display="flex" alignItems="center" gap={{ xs: 0.5, md: 1 }}>
            <IconButton onClick={colorMode.toggleColorMode} sx={{ p: { xs: 1, md: 1.25 } }}>
              {theme.palette.mode === "dark" ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
            </IconButton>
            <IconButton sx={{ p: { xs: 1, md: 1.25 } }}>
              <NotificationsOutlinedIcon />
            </IconButton>
            <IconButton sx={{ p: { xs: 1, md: 1.25 } }}>
              <SettingsOutlinedIcon />
            </IconButton>
            <IconButton sx={{ p: { xs: 1, md: 1.25 } }}>
              <PersonOutlinedIcon />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Topbar;
