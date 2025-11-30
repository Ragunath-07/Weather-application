import cloudy from "../assets/cloudy.mp4"
import { useContext } from "react";
import { WeatherContext } from "../components/WeatherContext";
import { Link } from "react-router-dom";

function Result() {

    const { weather } = useContext(WeatherContext);

    return (
        <div className="relative h-screen w-screen">
            <video autoPlay loop muted playsInline src={cloudy}
                className="absolute top-0 left-0 w-full h-full object-cover -z-10">
            </video>
            <div className="flex justify-center h-full items-center mx-2">

                <div className="bg-black bg-opacity-40 px-16 md:px-32 py-10 z-10 text-white rounded-md">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-center">{weather ? `Weather in ${weather?.name}` : "No Data"}</h1>
                    {weather ? (
                        <div className="flex flex-col items-center">
                            <div className="flex flex-col gap-3 mt-5">
                                <div className="rounded-md px-3 py-4 bg-white text-slate-800 bg-opacity-60 text-center">
                                    <h1 className="text-3xl font-bold">Temperature 🌡️</h1>
                                    <p className="text-center text-4xl">{weather?.main?.temp}°C</p>
                                </div>

                                <div className="rounded-md px-3 py-4 bg-white text-slate-800 bg-opacity-60 text-center">
                                    <h1 className="text-3xl font-bold">Weather ☁️</h1>
                                    <p className="text-center text-4xl">{weather?.weather?.[0]?.main}</p>
                                </div>

                                <div className="rounded-md px-3 py-4 bg-white text-slate-800 bg-opacity-60 text-center">
                                    <h1 className="text-3xl font-bold">Condition 🌫️</h1>
                                    <p className="text-center text-4xl">{weather?.weather?.[0]?.description}</p>
                                </div>
                            </div>
                            <Link to={"/"}><button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md mt-5">Home</button></Link>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <p className="text-xl font-semibold">No City found ⚠️</p>
                            <Link to={"/"}><button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md mt-5">Home</button></Link>
                        </div>
                    )}

                </div>

            </div>
        </div>
    )
}

export default Result