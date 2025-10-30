'use client'

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { fetchWeather } from "@/store/weatherSlice";
import { useAppDispatch, useAppSelector } from "@/types/hooks";
import { useEffect } from "react";
import WeatherIcon from "./WeatherIcon";
import { Spinner } from "./ui/spinner";

const WeatherDialog = ({ onClick }: { onClick: () => void }) => {


  const dispatch = useAppDispatch();

  const { selectedUser } = useAppSelector(state => state.users)
  const { weather, loading } = useAppSelector(state => state.weather)



  useEffect(() => {
    if (!selectedUser) return

    const fetchData = () => {
      dispatch(fetchWeather({ 
        lat: selectedUser.location.coordinates.latitude, 
        lon: selectedUser.location.coordinates.longitude 
      }))
    }

    fetchData()
    const interval = setInterval(fetchData, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [selectedUser, fetchWeather])

  return (
    <Dialog>
      <div>
        <DialogTrigger asChild>
          <Button onClick={onClick}>Weather</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
           <DialogTitle className="flex justify-between items-center mt-3">
              <div>
                {selectedUser?.location.city}, {selectedUser?.location.country}
              </div>
            </DialogTitle>
            {loading
            ? <div className="flex justify-center items-center min-h-[100px]"><Spinner className="size-6" /> </div>
            :
            <>
              <DialogHeader>
                <div  className="flex justify-between flex-row">
                  <div>
                    <div>Current: {weather?.current_weather?.temperature}°C</div>
                    <div>Lowest daily: {weather?.daily?.temperature_2m_min[0]}°C </div>
                    <div>Highest today: {weather?.daily?.temperature_2m_max[0]}°C</div>
                  </div>
                    <div>
                     <WeatherIcon code={weather?.current_weather.weathercode ?? 3} />
                  </div> 
                </div>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
              </DialogFooter>
            </>
            }
        </DialogContent>
      </div>
    </Dialog>
  );
}

export default WeatherDialog;