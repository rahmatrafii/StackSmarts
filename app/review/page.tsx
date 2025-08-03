"use client"
import React, {useEffect, useState} from 'react';
import {useLocalStorage} from "@/hooks/useLocalStorage";
import {JawabanList, SetupType, SoalList, SoalType} from "@/types";
import {useRouter} from "next/navigation";
import {BsArrowRepeat} from "react-icons/bs";
import Loading from "@/components/loading";

const ReviewPage = () => {
    const {push} = useRouter();
    const [totalBenar, setTotalBenar] = useState(0);
    const [dataUser, setDataUser] = useLocalStorage<SetupType>("setup", {level: "", nama: "", teknologi: ""});
    const [jawabanUser, setJawabanUser] = useLocalStorage<JawabanList>("jawaban", []);
    const [soal, setSoal] = useLocalStorage<SoalList>("soal", []);
    const [status, setStatus] = useLocalStorage("status", "");
    const [hasil, setHasil] = useState();

    useEffect(() => {
        soal.map((item, indexSoal) => {
            jawabanUser.map((item2) => {
                if (indexSoal + 1 === item2.nomor) {
                    if (item.answer === item2.jawaban) {
                        setTotalBenar((prev) => prev + 1);
                    }
                }
            })
        })
    }, [soal, jawabanUser]);

    useEffect(() => {
        if (status && status === "mengerjakan") {
            push("/play");
        } else if (status && status === "setup") {
            push("/setup")
        }
    }, [status]);

    const handleClick = () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem("soal")
            localStorage.removeItem("setup")
            localStorage.removeItem("jawaban")
            localStorage.removeItem("timer")
        }
        setStatus("setup")
        push("/setup")
    }

    return (
        soal.length === 0 ? (<Loading/>) : (
            <div className={"page-style"}>
                <div className={"max-w-xl w-full py-10"}>
                    <div className={"mb-5"}>
                        <span className={"font-light text-base"}>Nama : </span>
                        <h4 className={"text-lg font-normal pl-2 py-2.5 bg-gray-300 rounded-[5px]"}>{dataUser.nama}</h4>
                    </div>
                    <div className={"mb-5"}>
                        <span className={"font-light text-base"}>Teknologi : </span>
                        <h4 className={"text-lg font-normal pl-2 py-2.5 bg-gray-300 rounded-[5px]"}>{dataUser.teknologi}</h4>
                    </div>
                    <div className={"mb-5"}>
                        <span className={"font-light text-base"}>Level : </span>
                        <h4 className={"text-lg font-normal pl-2 py-2.5 bg-gray-300 rounded-[5px]"}>{dataUser.level}</h4>
                    </div>

                    <div
                        className={"w-[200px] mx-auto h-[200px] rounded-full bg-black text-white flex-center flex-col  font-semibold shadow-lg mb-8"}>
                        <h3 className={"text-base font-light"}>Skor Kamu</h3>
                        <h3 className={"text-4xl"}>{totalBenar}/{soal.length}</h3>
                    </div>

                    <div>
                        <button onClick={handleClick}
                                className={"flex items-center cursor-pointer  group hover:text-slate-300  bg-black text-white px-8 py-2 rounded-[5px] flex-nowrap mx-auto mb-5 "}>Coba
                            Lagi <BsArrowRepeat className={"group-hover:rotate-180 transition text-lg font-bold ml-2"}/>
                        </button>
                    </div>

                    <div>
                        {soal.map((item, indexSoal) => {
                            const jawabanSekarang = jawabanUser.find((jawaban) => jawaban.nomor === indexSoal + 1);
                            return (
                                <div key={`${item.question}${indexSoal}`} className={"mb-8 border-t-[2px] shadow-lg rounded-[6px] p-5"}>
                                    <h1 className={"text-lg mb-5"}>{item.question}</h1>
                                    <div className={"flex flex-col gap-y-2 mb-5"}>

                                        {item.options.map((value, i) => {
                                            return (
                                                <div key={value}
                                                     className={`${item.answer === value ? "bg-green-300" : jawabanSekarang?.jawaban === value ? "bg-red-300" : "bg-gray-300"}   py-4 pl-4  rounded-[10px] font-semibold`}>
                                                    {value}
                                                </div>
                                            )
                                        })}
                                    </div>
                                    <p><span className={"font-semibold"}>Penjelasan </span>: {item.explanation}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        )
    )
        ;
};

export default ReviewPage;