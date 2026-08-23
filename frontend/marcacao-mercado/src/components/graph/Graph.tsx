import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";

import zoomPlugin from "chartjs-plugin-zoom";
import "hammerjs";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  zoomPlugin,
);
interface GraphProps {
  x: Date[];
  y: number[];
  title: string;
  movingAveragePeriod?: number;
}

function Graph({ x, y, title, movingAveragePeriod = 18 }: GraphProps) {
  const movingAverage = y.map((_, index) => {
    if (index < movingAveragePeriod - 1) {
      return null;
    }

    const values = y.slice(index - movingAveragePeriod + 1, index + 1);

    const average =
      values.reduce((sum, value) => sum + value, 0) / movingAveragePeriod;

    return average;
  });

  const data = {
    labels: x.map((date) =>
      new Date(date).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    ),
    datasets: [
      {
        label: title,
        data: y,
        borderColor: "#8a5300",
        backgroundColor: "rgba(37,99,235,0.2)",
        borderWidth: 2,
        tension: 0.3,
        fill: false,
        pointRadius: 0,
      },
      {
        label: `Média móvel (${movingAveragePeriod})`,
        data: movingAverage,
        fill: "origin",
        backgroundColor: "rgba(1, 8, 99, 0.08)",
        pointRadius: 0,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: title,
        align: "start",
      },
      zoom: {
        pan: {
          enabled: false, // desliga pan
        },
        zoom: {
          drag: {
            enabled: true, // 👈 SELEÇÃO DE ÁREA
            backgroundColor: "rgba(0,0,0,0.1)",
            borderColor: "rgba(0,0,0,0.4)",
            borderWidth: 1,
          },
          wheel: {
            enabled: false, // desliga scroll zoom
          },
          pinch: {
            enabled: false, // desliga pinch
          },
          mode: "x", // só eixo X (normal pra gráficos de data)
        },
        limits: {
          x: {
            minRange: 1,
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
  };

  return <Line data={data} options={options} />;
}

export default Graph;
