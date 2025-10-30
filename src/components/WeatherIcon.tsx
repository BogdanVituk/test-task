import { JSX } from "react";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiFog, WiThunderstorm } from "react-icons/wi";

const codeMap: Record<number, { icon: JSX.Element; label: string;}> = {
    0: { icon: <WiDaySunny className="text-yellow-400" />, label: "Clear sky" },
    1: { icon: <WiDaySunny className="text-yellow-400" />, label: "Mainly clear" },
    2: { icon: <WiCloud className="text-gray-400" />, label: "Partly cloudy" },
    3: { icon: <WiCloud className="text-gray-400" />, label: "Overcast" },
    45: { icon: <WiFog className="text-gray-400" />, label: "Fog" },
    61: { icon: <WiRain className="text-blue-400" />, label: "Rain" },
    71: { icon: <WiSnow className="text-blue-200" />, label: "Snow" },
    95: { icon: <WiThunderstorm className="text-yellow-500" />, label: "Thunderstorm" },
}

const WeatherIcon = ({code}: {code: number}) => {

    const entry = codeMap[code] || "";

    return (
        <div className="flex flex-col items-center gap-1 text-sm text-gray-700">
            <div className="text-4xl">{entry.icon}</div>
            <span>{entry.label}</span>
        </div>
    )
}

export default WeatherIcon;