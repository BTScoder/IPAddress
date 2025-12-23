import { useState } from "react";
import useFetch from "./components/useFetch";
import Form from "./components/Form";
import Hover from "./components/Hover";
import Map from "./components/MyMap";

function App() {
  const [ispAddress, setispAddress] = useState("");
  const { data: country } = useFetch(
    `https://geo.ipify.org/api/v2/country,city?apiKey=at_m1e6elPpmf5BpFGE3u6se8Bl3xseQ&ipAddress=${ispAddress}`
  );

  const getIspAddress = (isp) => {
    setispAddress(isp);
  };

  // console.log(country?.location?.lat)

  return (
    <>
      <div
        className="upperDiv w-full h-[250px] text-center relative"
        style={{ backgroundImage: "url('./pattern-bg-desktop.png')" }}
      >
        <h1 className="text-center text-white text-3xl p-4">
          Ip Address Tracker
        </h1>
        {/* <p></p> */}
        <div>
          <Form setData={getIspAddress} />
        </div>
        <div className="hoverDiv z-10 shadow-2xl bg-white rounded-lg relative my-5 w-[80%] max-w-4xl mx-auto p-10">
          <Hover diffData={country ?? {}} />
        </div>
      </div>
      <div className="lowerDiv relative z-0" style={{ height: "500px" }}>
        <Map
          dataLat={country?.location?.lat}
          dataLng={country?.location?.lng}
        />
      </div>
    </>
  );
}

export default App;
