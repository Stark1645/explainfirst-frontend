import Navbar from "../components/common/Navbar";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { name: "Teach-Ready", value: 12 },
  { name: "Partial", value: 15 },
  { name: "Memorized", value: 18 }
];

function FacultyDashboard() {
  return (
    <>
      <Navbar role="faculty" />

      <Grid container spacing={3} sx={{ p: 4 }}>
        <Grid item xs={12}>
          <Typography variant="h4" fontWeight="bold">
            Faculty Analytics
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Student Understanding Distribution
              </Typography>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Insight
              </Typography>
              <Typography>
                Most students are overconfident and fail when challenged.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}

export default FacultyDashboard;
