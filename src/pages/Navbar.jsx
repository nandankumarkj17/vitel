import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function NavBar ()
{
   const toast = useRef( null );
   const navigate = useNavigate()
   const handleLogout = () =>
   {
      toast.current?.show( { severity: "success", detail: "Logged out successfully", life: 3000 } );
      setTimeout( () => { navigate( '/' ) }, 1000 )

   }
   return (
      <nav className="w-full flex justify-between items-center px-6 py-6 bg-gradient-to-r from-blue-800 to-indigo-900 shadow-md text-white">
         <Toast ref={toast} position="top-right" className="z-60 opacity-100" />
         <div className="text-4xl font-bold tracking-wider">Vitel</div>
         <div className="flex items-center h-12">
            <Button tooltip="Logout" tooltipOptions={{ position: 'left' }} onClick={handleLogout}>
               <i className="pi pi-sign-out text-white " style={{ fontSize: '1.3rem' }} />
            </Button>

         </div>
      </nav>
   );
}
