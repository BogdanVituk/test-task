import { useEffect, useState } from "react"

export const useLocaleStorage = <T>(key: string, defData: T) => {
    const [data, setData] = useState<T>(() => {
        const localeData = localStorage.getItem(key);
        return localeData ? JSON.parse(localeData) :  defData
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(defData));
    }, [key, data])

    return [data, setData] as const;
}