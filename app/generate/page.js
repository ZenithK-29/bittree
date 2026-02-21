"use client"
import React, { use, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useSearchParams } from 'next/navigation';

const Generate = () => {

  // const [link, setlink] = useState("")
  // const [linktext, setlinktext] = useState("")
  const searchParams = useSearchParams()

  const [links, setLinks] = useState([{link: "", linktext: ""}])
  const [handle, sethandle] = useState(searchParams.get("handle") || "")
  const [piclink, setpiclink] = useState("")
  const [desc, setdesc] = useState("")

  const handleChange = (index, link, linktext) => {
    setLinks((initialLinks)=>{
      return initialLinks.map((item, i)=>{
        if(i==index){
          return {link: link, linktext: linktext}
        }

        else{
          return item
        }
      })
    })
  }
  
  const addLink = () => {
    setLinks(links.concat([{link: "", linktext: ""}]))
  }
  

  const submitLinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "link": links,
      "handle": handle,
      "pic": piclink,
      "desc": desc
    });

    console.log(raw)

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions)
    const result = await r.json()
    if(result.success){
      toast.success(result.message)
      setLinks([{link: "", linktext: ""}])
      sethandle("")
      setpiclink("")
      setdesc("")
    }
    else{
      toast.error(result.message)
    }

   
  }


  return (
    <div className='bg-[#d2e823] min-h-screen grid grid-cols-2'>

      
      <div className='col1 flex flex-col justify-center items-center mt-20'>
        <div className='flex flex-col gap-5 my-8'>

          <h1 className='font-bold text-5xl my-8 text-[#254f1a] text-center'>Create you BitTree</h1>
          <div className="item flex flex-col gap-3">

            <h2 className='font-semibold text-3xl'>Step 1: Claim your handle</h2>
            <div className='flex flex-col mx-4'>
              <input value={handle || ""} onChange={e=>(sethandle(e.target.value))} className='bg-white px-4 py-4 focus:outline-yellow-300 rounded-md' type="text" placeholder="Choose a handle" name="" id="" />
            </div>
          </div>

          <div className="item flex flex-col gap-3">

            <h2 className='font-semibold text-3xl'>Step 2: Add your links</h2>
            {links && links.map((item, index)=>{
              return <div key={index} className='flex gap-5 mx-4'>
              <input value={item.linktext || ""} onChange={e=>(handleChange(index, item.link, e.target.value))} className='bg-white px-4 py-4 focus:outline-yellow-300 rounded-md' type="text" placeholder="Enter link text" name="" id="" />
              <input value={item.link || ""} onChange={e=>(handleChange(index, e.target.value, item.linktext))} className='bg-white px-4 py-4 focus:outline-yellow-300 rounded-md' type="text" placeholder="Enter link" name="" id="" />
            </div>
            })}
            
              <button onClick={() => addLink()} className='bg-[#c22fd7] text-white p-2 rounded-md font-semibold mx-6 cursor-pointer '>+ Add Link</button>

          </div>

          <div className="item flex flex-col gap-3">
            <h2 className='font-semibold text-3xl'>Step 3: Add your image and description</h2>
            <div className='flex flex-col gap-5 mx-4'>
              <input value={piclink || ""} onChange={e=>(setpiclink(e.target.value))} className='bg-white px-4 py-4 focus:outline-yellow-300 rounded-md' type="text" placeholder="Enter link to your pic" name="" id="" />
              <input value={desc || ""} onChange={e=>(setdesc(e.target.value))} className='bg-white px-4 py-4 focus:outline-yellow-300 rounded-md' type="text" placeholder="Enter your description" name="" id="" />
              <button disabled={piclink=="" || handle=="" || links.some(item => item.link=="" || item.linktext=="")} onClick={()=>{submitLinks()}} className='disabled:bg-pink-200 disabled:cursor-auto bg-[#c22fd7] text-white p-2 rounded-md font-semibold mx-6 cursor-pointer'>Create</button>
            </div>
          </div>

          <ToastContainer />

        </div>
      </div>
      <div className='col2 h-screen'>
        <img className='h-full object-contain ' src="generate.png" alt="" />
      </div>
    </div>
  )
}

export default Generate
