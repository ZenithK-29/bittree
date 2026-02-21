"use client"
import { useState } from "react";
import { Router, useRouter } from "next/navigation";

export default function Home() {

  const [text, settext] = useState("linktr.ee/")
  const router = useRouter()
  const createtree = () => {

    let link
    if (text.startsWith("linktr.ee/")) {
      link = text.split("/")[1]
    }
    router.push("/generate?handle="+link)
  }
  return (
    <main>
      <section className="bg-[#d2e823] min-h-[100vh] grid grid-cols-2">
        <div className="flex justify-center flex-col ml-[10vw] gap-2">
          <p className="text-[#254f1a] font-bold text-8xl">A link in bio </p>
          <p className="text-[#254f1a] font-bold text-8xl"> built for you.</p>
          <p className="text-[#254f1a] font-semibold text-xl mt-2">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>

          <div className="input flex gap-5">
            <input value={text} onChange={(e) => settext(e.target.value)} type="text" placeholder="Enter your handle" className="bg-white p-4 pr-12 rounded-lg" />
            <button onClick={() => createtree()} className="text-white bg-[#254f1a] p-4 px-14 rounded-full font-semibold">Get started for free</button>
          </div>
        </div>
        <div className="flex justify-center items-center flex-col mr-[10vw]">
          <img className="rounded-lg mt-10" src="/home.png" alt="" />
        </div>


      </section>

      <section className="bg-red-600 min-h-[100vh]">

      </section>
    </main>
  );
}
