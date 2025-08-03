import Image from "next/image";
import React from "react";
import Link from "next/link";
import {FaArrowRight} from "react-icons/fa";


export default function Home() {
    return (
        <div className={"page-style"}>

            <Image src={"/logo.webp"} alt={"logo"} width={300} height={300}
                   className={"w-[150px] sm:w-[200px] md:w-[250px] mb-7"}/>
            <p className={"text-slate-600 text-center max-w-[300px] mb-8"}>Selamat datang! Temukan sejauh mana pemahaman
                Anda tentang
                framework atau bahasa pemrograman favorit.</p>
            <Link href={"/setup"}
                  className={"flex items-center group hover:text-slate-300 w-min bg-black text-white px-8 py-2 rounded-[5px]"}>
                Lanjutkan
                <FaArrowRight className={"ml-2 group-hover:translate-x-2 transition"}/>
            </Link>

        </div>
    );
}
