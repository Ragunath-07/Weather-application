import cloudy from "../assets/cloudy.mp4"
import { Link } from "react-router-dom"
import { useContext } from "react";
import { WeatherContext } from "../components/WeatherContext";


function WeatherApp() {

    const { handleCity, getReport } = useContext(WeatherContext);

    return (
        <section>
            <div className="relative h-screen w-screen">
                <video autoPlay loop muted playsInline
                    src={cloudy}
                    className="absolute top-0 left-0 w-full h-full object-cover -z-10">
                </video>

                <div className="flex justify-center items-center h-full">

                    <div className="bg-black bg-opacity-40 px-16 md:px-32 py-10 z-10 text-white rounded-md">
                        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">Weather Report 🌤️</h1>
                        <p className="mb-4 md:text-xl text-center">I can give you weather report about your city :)</p>

                        <div className="flex flex-col items-center gap-3">
                            <input type="text"
                                placeholder="Enter your City name"
                                className="border px-3 py-2 rounded-md w-full bg-white bg-opacity-20 focus:outline-none"
                                onChange={handleCity} />
                            <Link to={"/result"}><button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md" onClick={getReport}>Get Report</button></Link>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    )
}

export default WeatherApp;