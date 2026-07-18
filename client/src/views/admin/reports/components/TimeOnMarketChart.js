import { Box, Heading } from "@chakra-ui/react";
import Card from "components/card/Card";
import { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { getApi } from "services/api";

const TimeOnMarketChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let result = await getApi("api/reporting/time-on-market");
        if (result?.status === 200) setData(result?.data);
      } catch (err) {
        console.error("Failed to fetch Time On Market data", err);
      }
    };
    fetchData();
  }, []);

  const options = {
    chart: { type: "line" },
    xaxis: { categories: data.map((d) => d.propertyType) },
    colors: ["#d53f8c"],
    stroke: { curve: 'smooth' },
    dataLabels: { enabled: true }
  };

  const series = [{ name: "Avg Days to Close", data: data.map((d) => d.avgDays) }];

  return (
    <Card mb={4}>
      <Heading size="md" mb={4}>Average Deal Closure Time Analytics</Heading>
      <Box>
        <ReactApexChart options={options} series={series} type="line" height={300} />
      </Box>
    </Card>
  );
};

export default TimeOnMarketChart;
