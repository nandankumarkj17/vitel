import React, { useEffect, useRef, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import Navbar from "./Navbar";
import { Calendar } from "primereact/calendar";
import { ProgressSpinner } from "primereact/progressspinner";
import { convertTimestampToDate, formatDate, formatDateTime, getCurrentDate } from "../utils/dateTime";
import axios from 'axios';
import { InputText } from "primereact/inputtext";
import { Tooltip } from 'primereact/tooltip';

export default function CdrData ()
{
   const toast = React.useRef( null ); //for alert
   const [ tableData, setTableData ] = useState( null ); //data

   //pagination
   const [ limit, setLimit ] = useState( 10 );
   const [ currentPage, setCurrentPage ] = useState( 1 );
   const [ totalRecords, setTotalRecords ] = useState( 0 );
   const [ pageCount, setPageCount ] = useState( 1 );
   const recordsPerPageOptions = [
      { label: "5", value: 5 },
      { label: "10", value: 10 },
      { label: "15", value: 15 },
      { label: "20", value: 20 },
   ];

   const [ loading, setLoading ] = useState( false )
   const [ filename, setFilename ] = useState( null ) //filename for download
   //query options
   const [ startDate, setStartDate ] = useState( null )
   const [ endDate, setEndDate ] = useState( null )
   
   // const cdrTypes = [ 'cdr', 'sms', 'porta_one' ];
   // const cdrTypes = {
   //    "CORE MNOs": "cdr_mno",
   //    "CORE CDR 1": "cdr_wtl",
   //    "CORE CDR 2": "sms",
   //    "CORE Billing": "porta_one"
   // };
   // const [cdrDropdownOptions, setCdrDropdownOptions] = useState([]);
   const [ selectedCdrType, setSelectedCdrType ] = useState( null )
   const cdrTypes = {
   "CORE MNOs": "cdr_mno",
   "CORE CDR 1": "cdr_wtl",
   "CORE CDR 2": "sms",
   "CORE Billing": "porta_one"
};
const cdrDropdownOptions = Object.keys(cdrTypes).map(label => ({
   label,
   value: cdrTypes[label]
}));



   //fetch cdr api query
   const fetchCdrData = ( params = `page=${currentPage}&limit=${limit}&data_source=${selectedCdrType}` ) =>
   {
      if ( !selectedCdrType || !startDate || !endDate )
      {
         return
      }
      setLoading( true )
      axios.get( `${process.env.REACT_APP_API_BASE_URL + process.env.REACT_APP_FETCH_CDR}?${params}` )
         .then( ( response ) =>
         {
            setLoading( false )
            const data = response?.data?.data || [];
            const total = response?.data?.meta?.total || 0;
            setTotalRecords( total );
            setPageCount( Math.ceil( total / limit ) );
            if ( data.length > 0 )
            {
               setTableData( data )
            } else
            {
               setTableData( [] );
            }
         } )
         .catch( error =>
         {
            setLoading( false );
            setTableData( [] );
            toast.current?.show( { severity: "error", detail: error?.response?.data?.message || "Failed to fetch data", life: 3000 } );
         } );
   };

//    useEffect(() => {
//    const fetchDataSourceOptions = async () => {
//       console.log("loading....")
//       try {
//          const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL + process.env.REACT_APP_DATASOURCE_DROPDOWN}`);
//          const apiData = response?.data?.data || [];
//          const formattedOptions = apiData.map(label => ({
//             label: label,
//             value: cdrTypes[label]
//          }));
//          setCdrDropdownOptions(formattedOptions);
//       } catch (error) {
//          console.error("Failed to fetch DataSourceDropdown:", error);
//       }
//    };
//    fetchDataSourceOptions();
// }, []);

   //call api when page limit changes
   
   useEffect( () =>
   {
      fetchCdrData()
   }, [ currentPage, limit ] )

   //selection change
   const handleSelectCdrType = ( e ) =>
   {
      // setSelectedCdrType( e.target.value )
      setSelectedCdrType(e.value);
      setTableData( null )
      setStartDate( null )
      setEndDate( null )
   }


   const handleSearch = () =>
   {
      if ( !startDate || !endDate )
      {
         toast.current?.show( { severity: "warn", detail: "Both start date and end date is required to search", life: 3000 } );
         return
      }
      if ( !selectedCdrType )
      {
         toast.current?.show( { severity: "warn", detail: "Please choose type", life: 3000 } );
         return
      }
      let inputStartDate, inputEndDate;
      if ( selectedCdrType === 'cdr' )
      {
         inputStartDate = formatDate( startDate )
         inputEndDate = formatDate( endDate )
      } else
      {
         inputStartDate = formatDateTime( startDate )
         inputEndDate = formatDateTime( endDate )
      }

      let query = `data_source=${selectedCdrType}&page=1&limit=${limit}&start_date=${inputStartDate}&end_date=${inputEndDate}`
      fetchCdrData( query )
   }


   const splitMultiple = ( multipleWord ) =>
   {
      return multipleWord.split( '_' ) // Split by underscores
         .map( word =>
            word.charAt( 0 ).toUpperCase() + word.slice( 1 )
         )
         .join( ' ' )
   }

   //download fileapi call
   const fileDownload = async () =>
   {
      try
      {
         const params = {
            data_source: selectedCdrType,
         };

         if ( startDate && endDate )
         {
            if ( selectedCdrType === 'cdr' )
            {
               params[ 'start_date' ] = formatDate( startDate );
               params[ 'end_date' ] = formatDate( endDate );
            } else
            {
               params[ 'start_date' ] = formatDateTime( startDate );
               params[ 'end_date' ] = formatDateTime( endDate );
            }
         } else
         {
            toast.current?.show( {
               severity: "warn",
               detail: 'Please provide start date and end date for download',
               life: 3000
            } );
            return
         }

         const queryString = new URLSearchParams( params ).toString();

         const res = await axios.get(
            `${process.env.REACT_APP_API_BASE_URL}${process.env.REACT_APP_FILE_DOWNLOAD}?${queryString}`,
            { responseType: 'blob' }
         );

         const url = URL.createObjectURL( new Blob( [ res.data ] ) );
         const link = document.createElement( 'a' );
         link.href = url;
         link.download = `${filename ? filename : selectedCdrType}.csv`;
         link.click();
         URL.revokeObjectURL( url );
      } catch ( err )
      {
         console.log( "Download failed:", err );
         toast.current?.show( {
            severity: "error",
            detail: err?.response?.data?.error || 'Error in downloading',
            life: 3000
         } );
      } finally
      {
         setLoading( false );
      }
   };



   return (
      <div className="w-[97%] justify-center items-center mx-auto">
         <Toast ref={toast} position="top-right" className="z-60 opacity-100" />
         <Navbar />
         {/* query options */}
         <div className="my-4 shadow-lg border border-slate-400 px-5 py-2 rounded-md flex items-center">
            <div className="flex items-center gap-3">
               <div className="flex items-center">
                  Type : <Dropdown options={cdrDropdownOptions} value={selectedCdrType}
                     onChange={handleSelectCdrType} placeholder="Selet Data Source" showClear
                     className="bg-slate-100 p-0" />
               </div>
               <div className="flex items-center">
                  Start Date :
                  <Calendar
                     id="calendar-start"
                     value={startDate}
                     onChange={( e ) => setStartDate( e.target.value )}
                     showTime={selectedCdrType !== 'cdr'}
                     maxDate={new Date()}
                     dateFormat="dd-mm-yy"
                     hourFormat="24"
                     showSeconds
                     hideOnDateTimeSelect={true}
                     className=" text-center h-10 rounded-md px-2"
                     inputStyle={{ backgroundColor: "#f1f5f9", padding: "2px" }}
                  />
               </div>
               <div className="flex items-center">
                  End Date :
                  <Calendar
                     id="calendar-start"
                     value={endDate}
                     showTime={selectedCdrType !== 'cdr'}
                     onChange={( e ) => setEndDate( e.target.value )}
                     onSelect={() => document.activeElement.blur()}
                     maxDate={new Date()}
                     minDate={startDate}
                     showSeconds
                     hideOnDateTimeSelect={true}
                     dateFormat="dd-mm-yy"
                     className=" text-center h-10 rounded-md px-2"
                     inputStyle={{ backgroundColor: "#f1f5f9", padding: "2px" }}
                  />
               </div>
               <div className="flex items-center gap-4">
                  <Button className="border  bg-[#070769cc] p-2 gap-2 text-white" onClick={handleSearch}>
                     Query Data  <i className="pi pi-search text-white" />
                  </Button>

               </div>
            </div>
         </div>

         {/* loading */}
         {loading ?
            <div className="w-[90vw] flex p-5  items-center justify-center">
               <ProgressSpinner />
            </div> :
            // helper text for first time
            !tableData ? (
               <div className="w-[90vw] flex p-5  items-center justify-center italic">
                  Choose Type and date range to query data
               </div>
            ) :
               // data table representation
               tableData && tableData.length > 0 ? (
                  <>
                     <div className="flex w-full items-center p-5 gap-5 justify-between mt-3">
                        <div className="w-full flex items-center gap-3 mb-3">
                           FileName:  <InputText value={filename} onChange={( e ) => setFilename( e.target.value )} className="bg-slate-100 p-2" maxLength={20} />
                           <Button className="bg-[#070769cc] p-2 text-white gap-2 " onClick={fileDownload}>Download<i className="pi pi-download" /></Button>
                        </div>
                        <div className="flex justify-end w-full">
  <div className="flex flex-wrap items-center gap-2 justify-end">
    <span className="mr-1 text-gray-600 font-bold">Records per page:</span>
    <Dropdown
      value={limit}
      options={recordsPerPageOptions}
      onChange={(e) => { setLimit(e.value); setCurrentPage(1) }}
      className="bg-gray-200 p-0"
    />
    <span className="text-gray-600 font-bold">Total Records: <span className="text-gray-500">{totalRecords}</span></span>
    <Tooltip target=".first-page-btn" content="Go to first page" position="top"/>
    <Button className="ml-2 border-gray-500 first-page-btn" onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>
      <span>{"|<"}</span>
    </Button>
    <Button className="p-1  form-control border-gray-400" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}> &lt;&lt; </Button>
    <span className="text-black mr-1"> Page {currentPage} of {pageCount}</span>
    <Button className="p-1 form-control border-gray-400" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === pageCount}> &gt;&gt; </Button>
    <Tooltip target=".last-page-btn" content="Go to last page" position="top" />
    <Button className=" border-gray-500 last-page-btn" onClick={() => setCurrentPage(pageCount)} disabled={currentPage === pageCount}>
      <span>{">|"}</span>
    </Button>
  </div>
</div>
                     </div>

                     <DataTable value={tableData} style={{ minWidth: 'auto' }} scrollable scrollHeight="70vh">
                        {Object.keys( tableData?.[ 0 ] ).map( ( col ) =>
                        {
                           if ( [ "updated_on", "created_on", "created_on_datetime", "updated_on_datetime", "start_date_datetime", "end_date_datetime" ].includes( col ) )
                           {
                              return <Column header={splitMultiple( col )} field={col} body={( rowData ) => <div>{convertTimestampToDate( rowData[ col ] )}</div>} />
                           } else
                           {
                              return <Column header={splitMultiple( col )} field={col} body={( rowData ) => rowData?.[ col ] == null ? 'Not Provided' : rowData?.[ col ]} />
                           }
                        }

                        )}
                     </DataTable>
                  </>
               ) :
                  // no data Found
                  (
                     <div className="text-center">No Result Found</div>
                  )}


      </div>
   );
}
