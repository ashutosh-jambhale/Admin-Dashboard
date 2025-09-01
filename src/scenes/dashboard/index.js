import {
  Box,
  Button,
  IconButton,
  Typography,
  useTheme,
  useMediaQuery,
  Grid,
  Stack,
  Container,
} from "@mui/material";
import { tokens } from "../../theme";
import { mockTransactions } from "../../data/mockData";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import Header from "../../components/Header";
import LineChart from "../../components/LineChart";
import GeographyChart from "../../components/GeographyChart";
import BarChart from "../../components/BarChart";
import StatBox from "../../components/StatBox";
import ProgressCircle from "../../components/ProgressCircle";

const Dashboard = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isSmDown = useMediaQuery(theme.breakpoints.down("md"));
  const isXlUp = useMediaQuery(theme.breakpoints.up("xl"));

  // Responsive chart heights
  const lineHeight = isXlUp ? 360 : isSmDown ? 240 : 300;
  const barHeight = isXlUp ? 320 : isSmDown ? 220 : 260;
  const geoHeight = isXlUp ? 260 : isSmDown ? 180 : 220;

  return (
    <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2 }, py: { xs: 1.5, md: 3 } }}>
      {/* HEADER */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 1.5, sm: 0 }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        mb={{ xs: 1.5, md: 3 }}
      >
        <Header title="DASHBOARD" subtitle="Welcome to your dashboard" />
        <Button
          fullWidth={isXs}
          sx={{
            mt: { xs: 1, sm: 0 },
            backgroundColor: colors.blueAccent[700],
            color: colors.grey[100],
            fontSize: { xs: "13px", md: "14px" },
            fontWeight: "bold",
            px: { xs: 1.5, md: 3 },
            py: { xs: 1, md: 1.25 },
          }}
        >
          <DownloadOutlinedIcon sx={{ mr: "10px" }} />
          Download Reports
        </Button>
      </Stack>

      {/* GRID */}
      <Grid container spacing={3}>
        {/* Row 1: Stat cards */}
        {[{
          title: "12,361",
          subtitle: "Emails Sent",
          icon: <EmailIcon sx={{ color: colors.greenAccent[600], fontSize: "26px" }} />,
          progress: "0.75",
          increase: "+14%",
        },{
          title: "431,225",
          subtitle: "Sales Obtained",
          icon: <PointOfSaleIcon sx={{ color: colors.greenAccent[600], fontSize: "26px" }} />,
          progress: "0.50",
          increase: "+21%",
        },{
          title: "32,441",
          subtitle: "New Clients",
          icon: <PersonAddIcon sx={{ color: colors.greenAccent[600], fontSize: "26px" }} />,
          progress: "0.30",
          increase: "+5%",
        },{
          title: "1,325,134",
          subtitle: "Traffic Received",
          icon: <TrafficIcon sx={{ color: colors.greenAccent[600], fontSize: "26px" }} />,
          progress: "0.80",
          increase: "+43%",
        }].map((card, i) => (
          <Grid key={i} item xs={12} sm={6} md={3}>
            <Box
              sx={{
                backgroundColor: colors.primary[400],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: { xs: 1.5, md: 2 },
                height: { xs: 110, md: 140, xl: 160 },
                borderRadius: 2,
              }}
            >
              <StatBox {...card} />
            </Box>
          </Grid>
        ))}

        {/* Row 2: Line chart + Transactions */}
        <Grid item xs={12} md={8}>
          <Box sx={{ backgroundColor: colors.primary[400], borderRadius: 2, height: "100%" }}>
            <Box
              mt={{ xs: 2, md: 3 }}
              px={{ xs: 2, md: 3 }}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Typography variant="h6" fontWeight={600} color={colors.grey[100]}>
                  Revenue Generated
                </Typography>
                <Typography variant="h4" fontWeight="bold" color={colors.greenAccent[500]}>
                  $59,342.32
                </Typography>
              </Box>
              <IconButton>
                <DownloadOutlinedIcon sx={{ fontSize: 26, color: colors.greenAccent[500] }} />
              </IconButton>
            </Box>
            <Box height={lineHeight} mt={1}>
              <LineChart isDashboard />
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box
            sx={{
              backgroundColor: colors.primary[400],
              borderRadius: 2,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              borderBottom={`4px solid ${colors.primary[500]}`}
              color={colors.grey[100]}
              p="15px"
            >
              <Typography color={colors.grey[100]} variant="h6" fontWeight={600}>
                Recent Transactions
              </Typography>
            </Box>

            <Box sx={{ overflowY: "auto", flex: 1, maxHeight: { xs: 280, md: 420, xl: 500 } }}>
              {mockTransactions.map((transaction, i) => (
                <Box
                  key={`${transaction.txId}-${i}`}
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  borderBottom={`2px solid ${colors.primary[500]}`}
                  p="12px 15px"
                >
                  <Box>
                    <Typography color={colors.greenAccent[500]} variant="body1" fontWeight={600}>
                      {transaction.txId}
                    </Typography>
                    <Typography color={colors.grey[100]} variant="body2">
                      {transaction.user}
                    </Typography>
                  </Box>
                  <Box color={colors.grey[100]} sx={{ mx: 1 }}>
                    {transaction.date}
                  </Box>
                  <Box
                    backgroundColor={colors.greenAccent[500]}
                    px="10px"
                    py="4px"
                    borderRadius="4px"
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    ${transaction.cost}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Grid>

        {/* Row 3: Bottom three panels */}
        <Grid item xs={12} md={4}>
          <Box sx={{ backgroundColor: colors.primary[400], borderRadius: 2, p: "24px", height: "100%" }}>
            <Typography variant="h6" fontWeight={600}>
              Campaign
            </Typography>
            <Box display="flex" flexDirection="column" alignItems="center" mt="20px">
              <ProgressCircle size={isSmDown ? "110" : isXlUp ? "140" : "125"} />
              <Typography variant="h6" color={colors.greenAccent[500]} sx={{ mt: "12px" }}>
                $48,352 revenue generated
              </Typography>
              <Typography variant="body2" align="center">
                Includes extra misc expenditures and costs
              </Typography>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={{ backgroundColor: colors.primary[400], borderRadius: 2, height: "100%" }}>
            <Typography variant="h6" fontWeight={600} sx={{ p: "24px 24px 0 24px" }}>
              Sales Quantity
            </Typography>
            <Box height={barHeight} mt="-12px" px={{ xs: 1, md: 0 }}>
              <BarChart isDashboard />
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={{ backgroundColor: colors.primary[400], borderRadius: 2, p: "24px", height: "100%" }}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: "12px" }}>
              Geography Based Traffic
            </Typography>
            <Box height={geoHeight}>
              <GeographyChart isDashboard />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
