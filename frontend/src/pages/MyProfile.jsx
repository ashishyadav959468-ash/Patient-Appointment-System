import React, { useContext, useState,  } from 'react'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'


const MyProfile = () => {

  const {userData, setUserData, token, backendUrl, loadUserProfileData} = useContext(AppContext)
  
 const [isEdit, setIsEdit] = useState(false)
 const [image,setImage] = useState(false)

  const updateUserProfileData = async ()=> {

    try {

      const formData = new FormData()

      formData.append('name',userData.name)
      formData.append('phone',userData.phone)
      formData.append('address',JSON.stringify(userData.address))
      formData.append('gender',userData.gender)
      formData.append('dob',userData.dob)

      image && formData.append('image',image)

      const {data} = await axios.post(backendUrl + '/api/user/update-profile',formData,{headers:{Authorization: `Bearer ${token}`}})

      if(data.success){
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else{
        toast.error(data.message)
      }


    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
     
  }

  return  userData &&(
    <div className="flex justify-center py-10 px-4">
      <div className="max-w-2xl w-full bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
        
        {/* Profile Image */}
        <div className="flex flex-col items-center">

          {
            isEdit
            ? <label htmlFor="image">
                <div className='inline-block relative cursor-pointer'>
                  <img className='w-36 rounded opacity-75' src={image ? URL.createObjectURL(image): userData.image} alt=""/>
                  <img className='w-10 absolute bottom-12 right-12' src={image ? '':assets.upload_icon} alt=""/>
                </div>
                < input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden/>
            </label>
            : <img
            className="w-36 h-36 rounded-full shadow-md border-4 border-darkgreen"
            src={userData.image}
            alt=''
          />
          }
           
          {
            isEdit
              ? <input
                className="bg-gray-50 text-3xl font-semibold text-center mt-4 border-b border-gray-300 focus:outline-none focus:border-darkgreen"
                type="text"
                value={userData.name}
                onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))}
              />
              : <p className="font-semibold text-3xl text-neutral-800 mt-4">{userData?.name || ""}</p>
          }
        </div>

        <hr className="bg-zinc-300 h-[1px] border-none my-6" />

        {/* Contact Info */}
        <div>
          <p className="text-darkgreen font-semibold tracking-wide text-sm mb-3">CONTACT INFORMATION</p>
          <div className="grid grid-cols-[1fr_3fr] gap-y-3 text-neutral-700">
            <p className="font-medium">Email:</p>
            <p className="text-indigo-600">{userData?.email || ""}</p>

            <p className="font-medium">Phone:</p>
            {
              isEdit
                ? <input
                  className="bg-gray-100 rounded px-2 py-1 max-w-52 border focus:outline-darkgreen"
                  type="text"
                  value={userData.phone}
                  onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                />
                : <p className="text-indigo-500">{userData.phone}</p>
            }

            <p className="font-medium">Address:</p>
            {
              isEdit
                ? <div className="flex flex-col gap-2">
                  <input
                    className="bg-gray-100 rounded px-2 py-1 border focus:outline-darkgreen"
                    onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                    value={userData.address.line1}
                    type="text"
                  />
                  <input
                    className="bg-gray-100 rounded px-2 py-1 border focus:outline-darkgreen"
                    onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                    value={userData.address.line2}
                    type="text"
                  />
                </div>
                : <p className="text-gray-600">
                  {userData?.address.line1} <br /> {userData.address.line2 }
                </p>
            }
          </div>
        </div>

        {/* Basic Info */}
        <div className="mt-8">
          <p className="text-darkgreen font-semibold tracking-wide text-sm mb-3">BASIC INFORMATION</p>
          <div className="grid grid-cols-[1fr_3fr] gap-y-3 text-neutral-700">
            <p className="font-medium">Gender:</p>
            {
              isEdit
                ? <select
                  className="max-w-28 bg-gray-100 rounded px-2 py-1 border focus:outline-darkgreen"
                  onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
                  value={userData.gender ||""}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                : <p className="text-gray-500">{userData.gender}</p>
            }

            <p className="font-medium">Birthday:</p>
            {
              isEdit
                ? <input
                  className="max-w-40 bg-gray-100 rounded px-2 py-1 border focus:outline-darkgreen"
                  type="date"
                  onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
                  value={userData.dob}
                />
                : <p className="text-gray-500">{userData.dob}</p>
            }
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center mt-10">
          {
            isEdit
              ? <button
                className="border border-darkgreen px-8 py-2 rounded-full hover:bg-darkgreen hover:text-white transition-all shadow-sm"
                onClick={updateUserProfileData} 
              >
                Save Information
              </button>
              : <button
                className="border border-darkgreen px-8 py-2 rounded-full hover:bg-darkgreen hover:text-white transition-all shadow-sm"
                onClick={() => setIsEdit(true)}
              >
                Edit
              </button>
          }
        </div>
      </div>
    </div>
  )
}

export default MyProfile

