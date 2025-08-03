"use client"
import React, {useEffect} from 'react';
import {useState} from "react";
import {FaArrowLeft, FaArrowRight} from "react-icons/fa";
import {contohSoal, level, teknologi} from "@/constant";
import {SetupType, SoalList, SoalType} from "@/types";
import {useLocalStorage} from "@/hooks/useLocalStorage";
import {useRouter} from "next/navigation";
import Loading from "@/components/loading";


const SetupPage = () => {
    const {push} = useRouter();

    const [setup, setSetup] = useState<SetupType>({
        nama: "",
        teknologi: "",
        level: "",
    });
    const [error, setError] = useState(false);
    const [status, setStatus] = useLocalStorage("status", "")


    useEffect(() => {
        if (status && status === "mengerjakan") {
            push("/play")
        } else if (status && status === "selesai") {
            push("/review")
        }
    }, [status]);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [soal, setSoal] = useLocalStorage<SoalList>("soal", []);
    const [dataSetup, setDataSetup] = useLocalStorage("setup", {});


    const [isShowing, setIsShowing] = useState<number>(1);

    const generateSoal = async () => {
        setIsLoading(true);
        setDataSetup(setup);

        const prompt = `
Buatkan 10 soal dan harus 10 soal pilihan ganda tentang ${setup.teknologi}  dengan tingkat kesulitan harus ${setup.level} atau setara seorang programmer ${setup.level}.
Soal dan pilihan jawaban harus logis, mudah dimengerti, dan menggunakan bahasa Indonesia yang baik.
5 soal harus mengandung contoh kode.
Jangan berikan nomer pada soal.
Setiap soal harus memiliki 4 pilihan jawaban yang merupakan pernyataan lengkap.
Berikan respons dalam format JSON yang valid.
Format JSON harus berupa array of objects, berikut contoh array of objectnya.
[
{
  "question": "...",
  "options": ["...", "...","...", "..."],
  "answer": "...",
  "explanation": "..."
},
{
  "question": "...",
  "options": ["...", "...","...", "..."],
  "answer": "...",
  "explanation": "..."
}
]
berikut penjelasanya : 
question: string berisi teks pertanyaan yang jelas dan lengka.Untuk soal yang mengandung kode, sertakan kode di dalam string tersebut.
options: array of string yang harus berisi 4 pilihan jawaban. Setiap pilihan harus berupa pernyataan yang lengkap dan berbeda satu sama lain. Untuk pilihan yang mengandung kode, sertakan kode di dalam string tersebut.
answer: string harus berisi jawaban yang benar dan harus salah satu dari options. dan harus isi jawabanya bukan urutan jawabanya (sama besar kecil spasinya).
explanation: string berisi penjelasan singkat dan padat mengapa jawaban tersebut benar dan mengapa pilihan lainnya salah.

Pastikan bahwa output JSON yang dihasilkan adalah satu blok kode JSON yang utuh dan valid, tanpa karakter tambahan atau teks deskriptif di luar blok JSON.
`;
        try {
            const res = await fetch("api/generate", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({prompt}),
            })

            const data: { combinedOutput: string, error: string } = await res.json();
            setSoal(JSON.parse(data.combinedOutput))
            setIsLoading(false);
            setStatus("mengerjakan")
            push("/play");

        } catch (error) {
            console.log("failed to fetch" + error)
            setError(true)
        }
        setIsLoading(false);
    }
    return (
        <>
            {
                isLoading && <Loading/>
            }

            <div className={"page-style gap-y-10"}>
                {
                    isShowing > 1 && (
                        <button
                            onClick={() => setIsShowing((prev) => prev - 1)}
                            className={" absolute text-2xl  w-min text-black   cursor-pointer  left-[5%] top-[5%]"}>
                            <FaArrowLeft/>
                        </button>
                    )
                }
                {
                    isShowing === 1 && (
                        <div className={"flex flex-col px-5 w-full max-w-lg"}>
                            <label htmlFor="nama" className={"mb-2"}>Nama</label>
                            <input type="text" name="nama" id="nama"
                                   className={"rounded-[5px] py-1.5 px-2  bg-gray-300 mb-5 max-w-[500px] w-full"}
                                   autoComplete={"off"}
                                   onChange={(e) => setSetup((prev) => ({
                                       ...prev,
                                       nama: e.target.value
                                   }))}
                                   value={setup.nama}
                            />
                            <button
                                onClick={() => setIsShowing(2)}
                                disabled={setup.nama.replace(/\s/g, "").length === 0}
                                className={`${setup.nama.replace(/\s/g, "").length === 0 ? "cursor-not-allowed" : "cursor-pointer"} flex items-center group hover:text-slate-300 w-min bg-black text-white px-8 py-2 rounded-[5px] `}>
                                Lanjutkan
                                <FaArrowRight className={"ml-2 group-hover:translate-x-2 transition"}/>
                            </button>
                        </div>
                    )
                }

                {
                    isShowing === 2 && (
                        <div className={"flex flex-col px-5 w-full max-w-lg"}>
                            <label htmlFor="teknologi" className={"mb-2"}>Teknologi</label>
                            <select
                                value={setup.teknologi}
                                onChange={(e) => setSetup((prev) => ({
                                    ...prev,
                                    teknologi: e.target.value
                                }))}
                                className="block max-w-[500px] w-full bg-gray-300 border appearance-none  text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-2 border-none focus:border-black p-3 cursor-pointer transition-all duration-300 mb-5">
                                <option></option>
                                {teknologi.map((value) => (
                                    <option value={value} key={value}>{value}</option>
                                ))}
                            </select>
                            <button
                                disabled={setup.teknologi == ""}
                                onClick={() => setIsShowing(3)}
                                className={`${setup.teknologi == "" ? "cursor-not-allowed" : "cursor-pointer"} flex items-center group hover:text-slate-300 w-min bg-black text-white px-8 py-2 rounded-[5px]`}>
                                Lanjutkan
                                <FaArrowRight className={"ml-2 group-hover:translate-x-2 transition"}/>
                            </button>
                        </div>
                    )
                }

                {
                    isShowing === 3 && (
                        <div className={"flex flex-col px-5 w-full max-w-lg"}>
                            <label htmlFor="level" className={"mb-2 font-bold"}>Level</label>
                            <div className={"flex  flex-col gap-y-5 mb-5"}>
                                {level.map((item) => (
                                    <div key={item}
                                         onClick={() => setSetup((prev) => ({
                                             ...prev,
                                             level: item
                                         }))}
                                         className={`${item == setup.level ? "border-black" : "border-gray-300"} border-[2px]  py-7 pl-3 bg-gray-300 rounded-[10px] cursor-pointer font-semibold`}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={generateSoal}
                                disabled={setup.level == ""}
                                className={`${setup.level == "" ? "cursor-not-allowed" : "cursor-pointer"} flex items-center  group hover:text-slate-300  bg-black text-white px-8 py-2 rounded-[5px] flex-nowrap w-min  mb-5`}>
                                Mulai
                                <FaArrowRight className={"ml-2 group-hover:translate-x-2 transition"}/>
                            </button>

                            {error && (<p className={"text-red-400"}>Gagal Membuat soal, harap coba kembali!!</p>)}
                        </div>
                    )
                }
            </div>
        </>
    )
};

export default SetupPage;