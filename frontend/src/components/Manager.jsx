import React, { useEffect, useRef, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid'

const Manager = () => {
    const ref = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const passwordRef = useRef()

    const getPasswords = async () => {
        let req = await fetch('http://localhost:3000/')
        let passwords = await req.json()
        setPasswordArray(passwords)
    }


    useEffect(() => {
        getPasswords()
    }, [])

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const showPassword = () => {
        if (ref.current.src.includes('icons/eyecross.png')) {
            ref.current.src = 'icons/eye.png'
            passwordRef.current.type = "text"
        }
        else {
            ref.current.src = 'icons/eyecross.png'
            passwordRef.current.type = "password"
        }
    }

    const savePassword = async () => {
        // delete if same id exists
        if (form.id) {
            await fetch('http://localhost:3000/', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ id: form.id })
            })
        }

        const payload = { ...form, id: uuidv4() }

        setPasswordArray([...passwordArray, payload])
        await fetch('http://localhost:3000/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        // localStorage.setItem('passwords', JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
        setForm({ site: "", username: "", password: "" })

        toast('Password Saved!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const deletePassword = async (id) => {
        setPasswordArray(passwordArray.filter(item => item.id !== id))
        await fetch('http://localhost:3000/', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id })
        })
        // localStorage.setItem('passwords', JSON.stringify(passwordArray.filter(item => item.id !== id)))

        toast('Password Deleted!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const editPassword = (id) => {
        setForm({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />
            {/* Same as */}
            <ToastContainer />

            <div className="fixed inset-0 z-[-2] min-h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

            <div className="container mx-auto my-5 max-w-4xl text-white">
                <h1 className='text-4xl font-bold text-center'>
                    <span className="text-green-500">&lt;</span>Key<span className="text-green-500">Vault/&gt;</span>
                </h1>
                <p className='text-green-800 font-bold text-lg text-center'>Your own Password Manager</p>

                <div className="flex flex-col p-4 gap-8 items-center w-full">

                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' type="text" className='rounded-full border border-green-500 w-full p-4 py-1' name="site" id="site" />
                    <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-8 w-full">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' type="text" className='rounded-full border border-green-500 p-4 py-1 w-full md:w-5/6' name="username" id='username' />

                        <div className="relative w-full md:w-2/3">

                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' type="password" className='rounded-full border border-green-500 w-full p-4 py-1' name="password" id='password' />
                            <span className="absolute right-2 top-2 cursor-pointer" onClick={showPassword}>
                                <img ref={ref} className='invert' width={20} src="/icons/eyecross.png" alt="eye/eyecross" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex gap-2 justify-center items-center bg-green-500 rounded-full px-6 py-2 w-full md:w-fit hover:bg-green-400 border border-white cursor-pointer disabled:cursor-not-allowed' disabled={!(form.site.trim() && form.username.trim() && form.password.trim())}>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save
                    </button>
                </div>
                <div className="passwords w-full px-2 sm:px-0">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No Passwords to show</div>}
                    {passwordArray.length !== 0 && (
                        <div className="overflow-x-auto rounded-md">
                            <table className="table-fixed w-full min-w-[500px] rounded-md overflow-hidden">
                                <thead className='bg-green-800'>
                                    <tr>
                                        <th className='py-2 w-[37%]'>Website</th>
                                        <th className='py-2 w-[26%]'>Username</th>
                                        <th className='py-2 w-[26%]'>Password</th>
                                        <th className='py-2 w-[10%]'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className='bg-slate-900'>
                                    {passwordArray.map((item, index) => {
                                        return <tr key={index}>
                                            <td className='py-2 border border-slate-800 text-center px-2'>
                                                <div className='flex justify-center flex-wrap gap-1'>

                                                    <a href={item.site} target='_blank' className='break-all'>{item.site}</a>
                                                    <div className='lordiconcopy cursor-pointer invert' onClick={() => copyText(item.site)}>

                                                        <lord-icon
                                                            style={{ 'width': '25px', 'height': '25px', 'paddingTop': '3px', 'paddingLeft': '5px' }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-2 border border-slate-800 text-center px-2'>
                                                <div className='flex justify-center items-center gap-1'>
                                                    <span className='truncate max-w-[130px]'>{item.username}</span>
                                                    <div className='lordiconcopy cursor-pointer invert' onClick={() => copyText(item.username)}>

                                                        <lord-icon
                                                            style={{ 'width': '25px', 'height': '25px', 'paddingTop': '3px', 'paddingLeft': '5px' }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-2 border border-slate-800 text-center px-2'>
                                                <div className='flex justify-center items-center gap-1'>
                                                    <span className='truncate max-w-[130px]'>{'•'.repeat(item.password.length)}</span>
                                                    <div className='lordiconcopy cursor-pointer invert' onClick={() => copyText(item.password)}>

                                                        <lord-icon
                                                            style={{ 'width': '25px', 'height': '25px', 'paddingTop': '3px', 'paddingLeft': '5px' }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-2 border border-slate-800 text-center'>
                                                <span className='cursor-pointer mx-1 invert' onClick={() => editPassword(item.id)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/gwlusjdu.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px" }}>
                                                    </lord-icon>
                                                </span>
                                                <span className='cursor-pointer mx-1 invert' onClick={() => deletePassword(item.id)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/skkahier.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px" }}>
                                                    </lord-icon>
                                                </span>
                                            </td>
                                        </tr>
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Manager