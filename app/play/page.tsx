"use client"
import React, {useState, useEffect} from 'react';
import {useLocalStorage} from "@/hooks/useLocalStorage";
import {JawabanList, SoalList} from "@/types";
import {FaArrowLeft, FaArrowRight} from "react-icons/fa";
import CountdownTimer from "@/components/countdown-timer";
import {useRouter} from "next/navigation";
import Loading from "@/components/loading";

const PlayPage = () => {
    const {push} = useRouter();
    const [soal, setSoal] = useLocalStorage<SoalList>("soal", [])
    const [showIndex, setShowIndex] = useState(1)
    const [semuajawaban, setSemuaJawaban] = useLocalStorage<JawabanList>("jawaban", []);
    const [targetDate, setTargetDate] = useState<number | null>(null);
    const [status, setStatus] = useLocalStorage("status", "")
    const [isLoading, setIsLoading] = useState(true);

    const handleJawaban = (nomor: number, jawaban: string) => {
        // 1. Cek apakah nomor sudah ada di dalam array
        const isNomorExist = semuajawaban.some(item => item.nomor === nomor);

        let newJawaban: JawabanList;

        if (isNomorExist) {
            // Jika nomor sudah ada, update jawabannya
            newJawaban = semuajawaban.map((item) => {
                if (item.nomor === nomor) {
                    return {...item, jawaban: jawaban};
                }
                return item;
            });
        } else {
            // Jika nomor belum ada, tambahkan objek baru ke array
            const newObjekJawaban = {nomor, jawaban};
            newJawaban = [...semuajawaban, newObjekJawaban];
        }

        // Perbarui state dengan array yang baru
        setSemuaJawaban(newJawaban);
    };


    useEffect(() => {
        if (status && status === "selesai") {
            push("/review")
        } else if (status && status === "setup") {
            push("/setup")
        } else {
            setIsLoading(false); // Selesai loading
        }
        const COUNTDOWN_KEY = 'timer';
        const TIMER_DURATION_IN_MINUTES = 10;
        // Jalankan hanya di sisi client
        if (typeof window !== 'undefined') {
            const storedTarget = localStorage.getItem(COUNTDOWN_KEY);

            if (storedTarget) {
                // Jika sudah ada waktu di localStorage, gunakan itu
                setTargetDate(parseInt(storedTarget, 10));
            } else {
                // Jika belum ada, buat waktu target baru dan simpan
                const newTarget = new Date().getTime() + TIMER_DURATION_IN_MINUTES * 60 * 1000;
                localStorage.setItem(COUNTDOWN_KEY, newTarget.toString());
                setTargetDate(newTarget);
            }
        }
    }, [status]);

    console.log(targetDate);


    const handleSelesai = () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem("timer");
        }
        setStatus("selesai")
        push("/review")
    }
    if (isLoading || !soal.length) {
        return <Loading/>;
    }


    return (

        <div className={"page-style"}>
            {soal?.map((value, key) => {
                const jawabanSekarang = semuajawaban.find((jawaban) => jawaban.nomor === showIndex);
                return (
                    showIndex === key + 1 && (
                        <div key={value.question}
                             className={"mx-5 bg-slate-200  rounded-[5px] shadow-sm p-5 max-w-xl"}>
                            <div className={"flex w-full mb-5 justify-between"}>
                            <span
                                className={"px-2 py-0.5 bg-black text-white rounded-[3px] "}>{showIndex}/{soal.length}</span>

                                <CountdownTimer targetDate={targetDate == null ? 0 : targetDate}
                                                handleSelesai={handleSelesai}/>
                            </div>

                            <div>
                                <h1 className={"text-lg mb-5"}>{value.question}</h1>
                                <div className={"flex flex-col gap-y-2 mb-5"}>
                                    {value.options.map((item) => {
                                        return (
                                            <div key={item}
                                                 onClick={() => handleJawaban(key + 1, item)}
                                                 className={`${jawabanSekarang?.jawaban === item ? "border-black bg-gray-200" : "border-gray-300 bg-gray-300"} border-[2px]  py-4 pl-4  rounded-[10px] cursor-pointer font-semibold`}>
                                                {item}
                                            </div>
                                        )
                                    })}
                                </div>
                                <div className={"w-full flex justify-between"}>
                                    <button
                                        onClick={() => setShowIndex((prev) => prev - 1)}
                                        disabled={showIndex <= 1}
                                        className={`${showIndex <= 1 && "opacity-50"} flex items-center cursor-pointer  group hover:text-slate-300  bg-black text-white px-8 py-2 rounded-[5px] flex-nowrap w-min `}>
                                        <FaArrowLeft className={"ml-2 group-hover:-translate-x-2 transition"}/>
                                    </button>
                                    {showIndex === soal.length && (
                                        <button
                                            onClick={handleSelesai}
                                            disabled={showIndex <= 1}
                                            className={`${showIndex <= 1 && "opacity-50"} flex items-center cursor-pointer  group hover:text-slate-300  bg-black text-white px-8 py-1 rounded-[5px] flex-nowrap w-min `}>
                                            Selesai
                                        </button>
                                    )}

                                    <button
                                        disabled={showIndex === soal.length}
                                        onClick={() => setShowIndex((prev) => prev + 1)}
                                        className={`${showIndex === soal.length && "opacity-50"} flex items-center cursor-pointer  group hover:text-slate-300  bg-black text-white px-8 py-2 rounded-[5px] flex-nowrap w-min `}>
                                        <FaArrowRight className={"ml-2 group-hover:translate-x-2 transition"}/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                )
            })}
        </div>
    );
};

export default PlayPage;