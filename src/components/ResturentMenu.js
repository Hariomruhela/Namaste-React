import { useEffect } from "react"





const ResturentMenu=()=>{
  useEffect(() => {
    DataFetch();
  }, []);

  const DataFetch = async () => {
    const data = await fetch(
      "http://127.0.0.1:8000/menu"
    );
    const json = await data.json();

     console.log(json);
    // setList(json?.data?.cards || []);
    // setFilterRestuarent(json?.data?.cards || [])
  };



    return <div>
        <h1>Name of Resturent</h1>
        <h3>cusin</h3>
        <h4>price</h4>
    </div>
}
export default ResturentMenu