import { useEffect, useState } from "react";
import { getAllPelanggan } from "./pelangganApi";

function Pelanggan() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await getAllPelanggan();
      console.log(res.data);

      setData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Data Pelanggan</h2>

      <hr />

      <p>Jumlah Data : {data.length}</p>
    </div>
  );
}

export default Pelanggan;