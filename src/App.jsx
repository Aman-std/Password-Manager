import { useState, useEffect, useRef } from 'react'
import { MdAddTask } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaCopy } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
// import { FaEyeSlash } from "react-icons/fa";

// import './App.css'

function App() {
  const [urls, setUrls] = useState([])
  // const [url, setUrl] = useState({})
  const [form, setForm] = useState({})

  const imgref = useRef()

  useEffect(() => {
    const data = localStorage.getItem("urls")
    if (data) {
      const dataS = JSON.parse(data)
      setUrls(dataS)
    }
    console.log("Well here we are..");

  }, []);

  const saveUrls = (urlsToSave) => {
    localStorage.setItem('urls', JSON.stringify(urlsToSave))
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // console.log(form)
  }

  const handleAdd = () => {
    if (!Object.values(form).every(value => value != "") || !Object.values(form).every(value => value.trim() != "")) {
      console.log("empty");
      return
    }
    const newurl = { ...form, ["id"]: String(Date.now()) }
    const newUrls = [...urls, newurl]
    setUrls(newUrls)
    saveUrls(newUrls)
    setForm({})
    console.log("Added")

  }

  const handleDelete = (e) => {
    // console.log(e.currentTarget.id)
    let x = confirm("Are you sure, you want to delete")
    if(!x){return}
    toast('🦄 Password Deleted', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
    const newUrls = urls.filter((item) => {
      if (e.currentTarget.id == item.id) {
        return false
      }
      return true
    })
    saveUrls(newUrls);
    setUrls(newUrls);
  }

  const handleEdit = (e) => {
    const newUrl = urls.filter((item) => {
      if (e.currentTarget.id == item.id) {
        return true
      }
      return false;
    })
    setForm(...newUrl)
    const newUrls = urls.filter(item => item.id != e.currentTarget.id)
    saveUrls(newUrls);
    setUrls(newUrls);
  }

  const handleCopy = (e) => {
    console.log(e.currentTarget.textContent)
    navigator.clipboard.writeText(e.currentTarget.textContent)
  }

  const handleEye = () => {
    // console.log(imgref.current.src.split("/")[4]);
    // console.log(imgref.current.parentElement.previousElementSibling.type);
    if (imgref.current.src.split("/")[4] == "eye.png") {
      imgref.current.src = "/icons/eyecross.png"
      imgref.current.parentElement.previousElementSibling.type = 'text'
    }
    else {
      imgref.current.src = "/icons/eye.png"
      imgref.current.parentElement.previousElementSibling.type = 'password'
    }

  }
  return (

    // <main className='flex flex-col items-center h-auto bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.3),rgba(255,255,255,0))]'>
    <main className='flex flex-col items-center  inset-0 -z-10 h-auto w-full bg-white bg-[radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:16px_16px]'>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className="logo flex flex-col items-center mt-4">
        <div className="logo text-3xl font-medium text-green-400">&lt;<span className='text-[#545252]'>Pass</span>OP/&gt;</div>
        <div className="logo text-[#545252]">Your Password Manager</div>
      </div>

      <div className="wrapper w-2/3 my-6">
        <section className='space-y-3'>

          <div className=''>
            <input className='border border-sky-200  bg-transparent w-full rounded-4xl px-4 h-10 focus:outline-0 focus:border-sky-300 focus:border-2 focus:text-[#545252]' placeholder='Enter Website URL' type="text" name='url' id='url' value={form.url ? form.url : ""} onChange={handleChange} />
          </div>

          <div className='passwordInput flex gap-3 relative'>

            <input className='border border-sky-200  bg-transparent w-full rounded-4xl px-4 h-10 focus:outline-0 focus:border-sky-300 focus:border-2 focus:text-[#545252]' placeholder='Enter Username' type="text" name='username' id='usrname' value={form.username ? form.username : ""} onChange={handleChange} />

            <input className='border border-sky-200  bg-transparent w-2/5 rounded-4xl px-4 h-10 focus:outline-0 focus:border-sky-300 focus:border-2 focus:text-[#545252]' placeholder='Enter Password' type="password" name="password" id="password" value={form.password ? form.password : ""} onChange={handleChange} />
            <div className='absolute right-2 top-2 opacity-80' onClick={handleEye}><img ref={imgref} width={24} src="/icons/eye.png" alt="showEye" /></div>

          </div>

          <div className='flex justify-center my-7'>
            <button className='bg-emerald-400 rounded-full py-1 px-4 hover:cursor-pointer' onClick={handleAdd}><MdAddTask /></button>
          </div>
        </section>

        <div className='border-b border-sky-300 w-7/8 mx-auto my-10'></div>
        <div className='mb-4 mx-2 text-lg font-medium opacity-90'>Your Passwords</div>

        <section className='border rounded border-indigo-300'>
          <div className="wrapper flex justify py-2 border-2 rounded-t border-indigo-300 bg-indigo-300 border-t border-t-indigo-300">
            <div className="left w-full text-center">Site</div>
            <div className="rigth w-full flex">
              <div className="username w-1/3">Username</div>
              <div className="password w-1/3">Password</div>
              <div className="action w-1/3">Action</div>
            </div>
          </div>
          {urls.length == 0 && <div>No Password to Show</div>}
          {urls.map(item => {
            return (

              <div key={item.id} className="wrapper flex  rounded-4xl py-2 pl-4 ">

                <div className="left w-full flex items-center gap-1" onClick={handleCopy}><a href={item.url} target='_blank'>{item.url}</a><span className='opacity-80 hover:cursor-pointer'><FaCopy /></span></div>

                <div className="rigth w-full flex ">

                  <div className="username w-1/3 flex items-center gap-1" onClick={handleCopy}>{item.username}<span className='opacity-80 hover:cursor-pointer'><FaCopy /></span></div>

                  <div className="password w-1/3 flex items-center gap-1" onClick={handleCopy}>{item.password}<span className='opacity-80 hover:cursor-pointer'><FaCopy /></span></div>

                  <div className="action w-1/3 space-x-2">
                    <button id={item.id} onClick={handleEdit} className=' rounded-full py-1 px-2 hover:cursor-pointer' ><FaEdit /></button>
                    <button id={item.id} onClick={handleDelete} className=' rounded-full py-1 px-2 hover:cursor-pointer'><MdDelete /></button>
                  </div>

                </div>

              </div>
            )
          })}

        </section>
      </div>

    </main>
  )
}

export default App
