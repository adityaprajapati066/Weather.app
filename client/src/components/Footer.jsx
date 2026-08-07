import React from 'react'

const Footer = () => {
  return (
     <div>
      <section>
      <div className="text-center">
        <h1 className="text-4xl font-bold mt-20">Trusted By</h1>
        <ul className='grid grid-cols-3 gap-6 justify-items-center mt-10 p-10'>
         <li className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/microsoft-logo.svg" alt="Micro" width="200" height="200" />
         </li>
         <li  className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/gett-logo.svg" alt="Get" width="200" height="200"/>
         </li>
         <li  className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/amazon_logo.svg" alt="amazon" width="200" height="200"/>
         </li>
         <li className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100' >
            <img src="https://openweathermap.org/payload/api/media/file/airbnb-logo.svg" alt="airbnb" width="200" height="200"/>
         </li>
         <li  className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/warner-bros-logo.svg" alt="warner" width="200" height="200"/>
         </li>
         <li  className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/google-logo.svg" alt="Google" width="200" height="200" />
         </li>
          <li  className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/bayer_logo.svg" alt="Google" width="200" height="200" />
         </li>
          <li  className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/Booking.com_logo.svg" alt="Google" width="200" height="200" />
         </li>
          <li  className='w-full px-4 py-6 flex items-center justify-center rounded-2xl bg-red-100'>
            <img src="https://openweathermap.org/payload/api/media/file/TomTom-Logo.svg" alt="Google" width="200" height="200" />
         </li>
         
        </ul>
        
      </div>
    </section>
    </div>
  )
}

export default Footer
