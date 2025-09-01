import { useState, useEffect } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, Typography, useTheme, useMediaQuery, Tooltip } from "@mui/material";
import { Link } from "react-router-dom";
import "react-pro-sidebar/dist/css/styles.css";
import { tokens } from "../../theme";
import { useSidebar } from "../../context/SidebarContext";

import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";

const Item = ({ title, to, icon, selected, setSelected, collapsed }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const content = (
    <MenuItem
      active={selected === title}
      style={{ color: colors.grey[100] }}
      onClick={() => setSelected(title)}
      icon={icon}
    >
      <Typography sx={{ fontSize: { xs: 13, md: 14 } }}>{title}</Typography>
      <Link to={to} />
    </MenuItem>
  );
  return collapsed ? (
    <Tooltip title={title} placement="right">
      {content}
    </Tooltip>
  ) : (
    content
  );
};


const Sidebar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const isXlUp = useMediaQuery(theme.breakpoints.up("xl"));

  const { collapsed, setCollapsed, toggled, setToggled, closeMobile } = useSidebar();
  const [selected, setSelected] = useState("Dashboard");


  useEffect(() => {
    setCollapsed(isSmDown ? true : false);
  }, [isSmDown, setCollapsed]);

  return (
    <Box
      sx={{
        "& .pro-sidebar-inner": {
          background: `${colors.primary[400]} !important`,
          borderRight: `1px solid ${colors.primary[500]}`,
        },
        "& .pro-icon-wrapper": { backgroundColor: "transparent !important" },
        "& .pro-inner-item": {
          padding: { xs: "6px 20px 6px 14px !important", md: "8px 28px 8px 18px !important" },
        },
        "& .pro-inner-item:hover": { color: "#868dfb !important" },
        "& .pro-menu-item.active": { color: "#6870fa !important" },

        // Expanded widths by breakpoint
        "& .pro-sidebar": {
          width: isXlUp ? "300px !important" : isMdUp ? "260px !important" : "240px !important",
          minWidth: isXlUp ? "300px !important" : isMdUp ? "260px !important" : "240px !important",
          transition: "width 200ms ease",
        },
        "& .pro-sidebar.collapsed": {
          width: "80px !important",
          minWidth: "80px !important",
        },

        // Ensure menu scrolls if long
        "& .pro-menu": {
          maxHeight: "100vh",
          overflowY: "auto",
          pr: 0.5,
        },
      }}
    >
      <ProSidebar
        collapsed={collapsed}
        toggled={toggled}            
        onToggle={setToggled}
        breakPoint="md"      
      >
        <Menu iconShape="square" onClick={() => isSmDown && closeMobile()}>
          {/* LOGO / TOGGLE ROW */}
          <MenuItem
            icon={<MenuOutlinedIcon />}
            onClick={(e) => {
              e.stopPropagation();
              if (isSmDown) setToggled((t) => !t);
              else setCollapsed((c) => !c);
            }}
            style={{ margin: "10px 0 20px 0", color: colors.grey[100] }}
          >
            {!collapsed && (
              <Box display="flex" justifyContent="space-between" alignItems="center" ml="8px" mr="6px">
                <Typography variant={isXlUp ? "h3" : "h4"} color={colors.grey[100]} sx={{ letterSpacing: 1 }}>
                  ADMIN
                </Typography>
              </Box>
            )}
          </MenuItem>

          {/* PROFILE */}
          {!collapsed && (
            <Box mb="22px" px={{ xs: 1, md: 2 }}>
              <Box display="flex" justifyContent="center" alignItems="center">
                <img
                  alt="profile-user"
                  width={isXlUp ? "110px" : "96px"}
                  height={isXlUp ? "110px" : "96px"}
                  src={`././assests/user.png`}
                  style={{ cursor: "pointer", borderRadius: "50%" }}
                />
              </Box>
              <Box textAlign="center" mt={1}>
                <Typography variant={isXlUp ? "h3" : "h4"} color={colors.grey[100]} fontWeight="bold">
                  AJ
                </Typography>
                <Typography variant="h6" color={colors.greenAccent[500]}>
                  Admin
                </Typography>
              </Box>
            </Box>
          )}

          {/* LINKS */}
          <Box paddingLeft={collapsed ? 0 : { xs: "6%", md: "10%" }} pb={1}>
            <Item title="Dashboard" to="/" icon={<HomeOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />

            {!collapsed && (
              <Typography variant="subtitle2" color={colors.grey[300]} sx={{ m: "15px 0 6px 20px" }}>
                Data
              </Typography>
            )}
            <Item title="Manage Team" to="/team" icon={<PeopleOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
            <Item title="Contacts Information" to="/contacts" icon={<ContactsOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
            <Item title="Invoices Balances" to="/invoices" icon={<ReceiptOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />

            {!collapsed && (
              <Typography variant="subtitle2" color={colors.grey[300]} sx={{ m: "15px 0 6px 20px" }}>
                Pages
              </Typography>
            )}
            <Item title="Profile Form" to="/form" icon={<PersonOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
            <Item title="Calendar" to="/calendar" icon={<CalendarTodayOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
            <Item title="FAQ Page" to="/faq" icon={<HelpOutlineOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />

            {!collapsed && (
              <Typography variant="subtitle2" color={colors.grey[300]} sx={{ m: "15px 0 6px 20px" }}>
                Charts
              </Typography>
            )}
            <Item title="Bar Chart" to="/bar" icon={<BarChartOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
            <Item title="Pie Chart" to="/pie" icon={<PieChartOutlineOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
            <Item title="Line Chart" to="/line" icon={<TimelineOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
            <Item title="Geography Chart" to="/geography" icon={<MapOutlinedIcon />} selected={selected} setSelected={setSelected} collapsed={collapsed} />
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;
