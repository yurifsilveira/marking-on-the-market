import { useParams } from "react-router-dom";
import Graph from "../components/graph/Graph.tsx";
import { useState, useEffect } from "react";

function Indicator() {
  const [data, setData] = useState(null);

  const { key } = useParams();

  useEffect(() => {
    if (!key) return;

    const item = localStorage.getItem(key);

    if (item) {
      setData(JSON.parse(item));
    }
  }, []);

  if (!data) {
    return (
      <div className="container">
        <h1 className="text-center mt-4 mb-4">{key}</h1>
      </div>
    );
  }

  return (
    <>
      <div className="container">
        <Graph x={data.x} y={data.y} title={data.title} />
      </div>
    </>
  );
}

export default Indicator;
