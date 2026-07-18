import { Box, Heading } from "@chakra-ui/react";
import Card from "components/card/Card";
import { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { getApi } from "services/api";

const MarketingROIChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let result = await getApi("api/reporting/marketing-roi");
        if (result?.status === 200) setData(result?.data);
      } catch (err) {
        console.error("Failed to fetch Marketing ROI data", err);
      }
    };
    fetchData();
  }, []);

  const options = {
    chart: { type: "bar" },
    xaxis: { categories: data.map((d) => d.source) },
    colors: ["#3182ce"],
    dataLabels: { enabled: false }
  };

  const series = [{ name: "Revenue ($)", data: data.map((d) => d.revenue) }];

  return (
    <Card mb={4}>
      <Heading size="md" mb={4}>Marketing ROI by Source</Heading>
      <Box>
        <ReactApexChart options={options} series={series} type="bar" height={300} />
      </Box>
    </Card>
  );
};

export default MarketingROIChart;
