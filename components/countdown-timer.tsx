"use client"
import React from 'react';
import {useCountdown} from '@/hooks/useCountdown';
import {useEffect} from "react";

interface CountdownTimerProps {
    targetDate: number;
    handleSelesai: () => void;// Waktu target dalam milidetik
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({targetDate, handleSelesai}) => {
    const timeLeftInSeconds = useCountdown(targetDate);

    useEffect(() => {
        if (timeLeftInSeconds <= 0) {
            handleSelesai();
        }
    }, [timeLeftInSeconds, handleSelesai]);
    const minutes = Math.floor(timeLeftInSeconds / 60);
    const seconds = timeLeftInSeconds % 60;

    // Format angka agar selalu dua digit
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;


    return (
        <div className=" font-bold px-2 py-0.5 bg-black text-white rounded-[3px] ">
            {formattedMinutes}:{formattedSeconds}
        </div>
    );
};

export default CountdownTimer;