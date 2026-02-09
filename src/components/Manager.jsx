import React, { use } from 'react'
import { useState, useEffect } from 'react'
import { useRef } from 'react'
import { Bounce, ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const passwordRef = useRef()
    const [form, setform] = useState({ site: '', username: '', password: '' })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setPasswordArray(passwords)


    }
    useEffect(() => {
        getPasswords()

    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            closeButton: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = "text"
    }
    const savePassword = async() => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            //  if any such id exist in db delete it
            await fetch("http://localhost:3000/",{
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id: form.id })
            })
            


            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ ...form, id: uuidv4() })
            })
            // localStorage.setItem('passwords', JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            // console.log([...passwordArray, form])
            setform({ site: '', username: '', password: '' })
            toast('Password saved successfully!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                closeButton: true,
                pauseOnHover: false,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
        }
        else {
            toast('Please fill all the fields with more than 3 characters!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                closeButton: true,
                pauseOnHover: false,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
        }
    }

    const deletePassword =async (id) => {
        console.log("deleting password with id: ", id)
        if (confirm("Are you sure you want to delete this password?")) {
            toast('Password deleted!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                closeButton: true,
                pauseOnHover: false,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
            setPasswordArray(passwordArray.filter((item) => item.id !== id))
            // localStorage.setItem('passwords', JSON.stringify(passwordArray.filter((item) => item.id !== id)))
            await fetch("http://localhost:3000/",{
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id })
            })
        }

    }
    const editPassword = (id) => {
        console.log("editing password with id: ", id)
        setform({...passwordArray.filter((item) => item.id === id)[0],id: id})
        setPasswordArray(passwordArray.filter((item) => item.id !== id))

    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (<>
        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={true}
            closeButton={true}
            rtl={false}
            draggable
            pauseOnHover={false}
            theme='light'

        />
        <ToastContainer />



        <div className="  mycontainer ">
            <h1 className='text-4xl font-bold text-center text-white'>
                <span className="text-green-700"> &lt;</span>
                Pass
                <span className="text-green-700">-OP/&gt;</span></h1>
            <p className='text-green-900 text-center text-lg'>your own password manager!</p>
            <div className="text-black flex flex-col  p-4 gap-8 items-center">
                <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='placeholder-zinc-700 rounded-full border border-green-500 w-full px-4 py-1 text-zinc-200' type="text" name='site' id='site' />
                <div className="flex w-full flex-col md:flex-row justify-between gap-8">
                    <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='placeholder-zinc-700 rounded-full border border-green-500 w-full px-4 py-1 text-zinc-200' type="text" name='username' id='username' />
                    <div className="relative flex items-center justify-center">

                        <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='placeholder-zinc-700 rounded-full border border-green-500 w-full px-4 py-1 text-zinc-200' type="password" name='password' id='password' />
                        <span className='absolute cursor-pointer onCli flex items-center right-1 text-white' onClick={showPassword}>
                            <lord-icon
                                src="https://cdn.lordicon.com/dicvhxpz.json"
                                trigger="morph"
                                stroke="bold"
                                state="morph-cross"
                                colors="primary:#0a5c15,secondary:#bcee66"
                            >
                            </lord-icon>
                        </span>
                    </div>
                </div>
                <button onClick={savePassword} className='flex ring-gray-500 ring-1 items-center justify-center gap-2 border border-zinc-900 bg-green-600 hover:font-bold hover:bg-green-500 rounded-full px-8 py-2 w-fit'><lord-icon
                    src="https://cdn.lordicon.com/efxgwrkc.json"
                    trigger="hover">
                </lord-icon>Save Password</button>
            </div>
            <div className="passwords">
                <h2 className='font-bold text-2xl py-4 text-zinc-700  shadow-white'>Your passwords</h2>
                {passwordArray.length === 0 && <div className='text-red-600'>No passwords saved yet!</div>}
                {passwordArray.length != 0 &&
                    <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                        <thead className=' text-white bg-purple-950'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-gray-950'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='text-center w-32 py-2  mx-auto  border-white text-zinc-400'><div className="flex justify-center items-center"><span><a href={item.site} target='_blank'>{item.site}</a></span><div className="copyicon cursor-pointer" onClick={() => { copyText(item.site) }}><img src="/copy.svg" alt="" /></div></div></td>
                                    <td className='text-center w-32 py-2 border-white text-zinc-400'><div className="flex justify-center items-center"><span>{item.username}</span><div className="copyicon cursor-pointer" onClick={() => { copyText(item.username) }}><img src="/copy.svg" alt="" /></div></div></td>
                                    <td className='text-center w-32 py-2 border-white text-zinc-400'><div className="flex justify-center items-center"><span>{"*".repeat(item.password.length)}</span><div className="copyicon cursor-pointer" onClick={() => { copyText(item.password) }}><img src="/copy.svg" alt="" /></div></div></td>
                                    <td className='text-center w-32 py-2 border-white text-zinc-400'><span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }} ><lord-icon src="https://cdn.lordicon.com/exymduqj.json"
                                        trigger="hover"
                                        colors="primary:#848484,secondary:#ffffff"
                                    ></lord-icon></span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/xyfswyxf.json"
                                            trigger="hover"
                                            colors="primary:#848484"
                                        >
                                        </lord-icon></span></td>
                                </tr>
                            })}
                        </tbody>
                    </table>}
            </div>
        </div>
    </>
    )
}

export default Manager
