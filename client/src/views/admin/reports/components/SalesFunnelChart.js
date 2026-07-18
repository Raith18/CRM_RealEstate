import { Box, Heading } from "@chakra-ui/react";
import Card from "components/card/Card";
import { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { getApi } from "services/api";

const SalesFunnelChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let result = await getApi("api/reporting/sales-funnel");
        if (result?.status === 200) setData(result?.data);
      } catch (err) {
        console.error("Failed to fetch Sales Funnel data", err);
      }
    };
    fetchData();
  }, []);

  const options = {
    chart: { type: "bar" },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 4,
      }
    },
    xaxis: { categories: data.map((d) => d.stage) },
    colors: ["#38a169"],
    dataLabels: { enabled: true }
  };

  const series = [{ name: "Count", data: data.map((d) => d.count) }];

  return (
    <Card mb={4}>
      <Heading size="md" mb={4}>Sales Pipeline Funnel</Heading>
      <Box>
        <ReactApexChart options={options} series={series} type="bar" height={300} />
      </Box>
    </Card>
  );
};

export default SalesFunnelChart;
