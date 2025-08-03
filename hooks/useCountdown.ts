// hooks/useCountdown.ts

import {useState, useEffect} from 'react';

// Fungsi untuk menghitung sisa waktu dalam detik
const getRemainingTime = (targetDate: number) => {
    const now = new Date().getTime();
    const timeLeft = targetDate - now;

    if (timeLeft < 0) {
        return 0; // Waktu sudah habis
    }

    return Math.floor(timeLeft / 1000); // Sisa waktu dalam detik
};

export const useCountdown = (targetDate: number) => {
    const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(targetDate));

    useEffect(() => {
        // Jalankan timer hanya di sisi client
        const interval = setInterval(() => {
            setTimeLeft(getRemainingTime(targetDate));
        }, 1000);

        // Hapus interval saat komponen di-unmount
        return () => clearInterval(interval);
    }, [targetDate]);

    return timeLeft;
};