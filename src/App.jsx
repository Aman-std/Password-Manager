import { useState, useEffect } from 'react'
// import './App.css'

function App() {
  const [urls, setUrls] = useState([])
  // const [url, setUrl] = useState({})
  const [form, setForm] = useState({})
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
    const newurl = {...form,["id"]:String(Date.now())}
    const newUrls = [...urls, newurl]
    setUrls(newUrls)
    saveUrls(newUrls)
    setForm({})
    console.log("Added")

  }

  const handleDelete = () => {
    
  }

  const handleEdit = () => {

  }

  return (

    <main className='flex flex-col items-center h-full bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.3),rgba(255,255,255,0))]'>

      <div className="wrapper w-2/3 my-10">
        <section className='space-y-3'>
          <div className=''>
            <input className='bg-sky-50 w-full rounded-4xl px-4 h-10' placeholder='Enter Website URL' type="text" name='url' id='url' value={form.url ? form.url : ""} onChange={handleChange} />
          </div>
          <div className='flex gap-3'>
            <input className='bg-sky-50 w-full rounded-4xl px-4 h-10' placeholder='Enter Username' type="text" name='username' id='usrname' value={form.username ? form.username : ""} onChange={handleChange} />
            <input className='bg-sky-50 w-2/5 rounded-4xl px-4 h-10' placeholder='Enter Password' type="password" name="password" id="password" value={form.password ? form.password : ""} onChange={handleChange} />
          </div>
          <div className='flex justify-center my-7'>
            <button className='bg-indigo-600 rounded-full py-2 px-5' onClick={handleAdd}>Add</button>
          </div>
        </section>

        <div className='border border-sky-200 w-7/8 mx-auto my-10'></div>

        <section className=''>
          <div className="wrapper flex justify rounded-4xl py-2">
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
              <div key={item.id} className="wrapper flex  rounded-4xl py-2">
                <div className="left w-full ">{item.url}</div>
                <div className="rigth w-full flex ">
                  <div className="username w-1/3">{item.username}</div>
                  <div className="password w-1/3">{item.password}</div>
                  <div className="action w-1/3 space-x-2">
                    <button onClick={handleDelete}>Delete</button>
                    <button onClick={handleEdit}>Edit</button>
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
