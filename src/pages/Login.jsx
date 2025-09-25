import { Toast } from 'primereact/toast';
import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login ()
{
   const [ form, setForm ] = useState( { name: '', password: '' } );
   const navigate = useNavigate();
   const toast = useRef( null )

   const handleSubmit = ( e ) =>
   {
      e.preventDefault();
      if ( form.name === 'admin' && form.password === 'admin' )
      {
         toast.current?.show( { severity: "success", detail: "Logged in successfully", life: 3000 } );
         setTimeout( () => { navigate( '/cdr' ) }, 1000 )

      }
   };

   const handleChange = ( e ) =>
   {
      const { name, value } = e.target;
      setForm( ( prev ) => ( { ...prev, [ name ]: value } ) );
   };

   return (
      <div className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
         style={{
            backgroundImage: "url('/bgimage.png')",
            backgroundPosition: "-90px center",
         }}>
         <Toast ref={toast} position="top-right" className="z-60 opacity-100" />
         {/* <div className="absolute inset-0 bg-black bg-opacity-60"></div> */}

         <div className="relative z-10 bg-white bg-opacity-95 backdrop-blur-md w-full max-w-md rounded-2xl shadow-2xl px-12 py-4 flex flex-col min-h-[600px]">
            <div className="flex flex-col items-center pt-2 pb-4">
               <h1 className="text-4xl font-extrabold text-blue-800">Vitel</h1>
            </div>
            <div className='flex flex-col items-center pt-6 pb-4'>
               <h2 className="text-2xl font-semibold text-gray-700 mt-10">Sign In</h2>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col pt-8">
               <div className="space-y-8 pt-7">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                     <input type="text" name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Password
                     </label>
                     <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                     />
                  </div>
               </div>


               <div className="mt-auto pb-2">
                  <button
                     type="submit"
                     className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition duration-200"
                  >
                     Login
                  </button>
               </div>
            </form>
         </div>
      </div>
   );
}