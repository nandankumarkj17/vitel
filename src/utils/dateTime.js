
   export function formatDate ( dateStr )
   {
      const date = new Date( dateStr );

      const dd = String( date.getDate() ).padStart( 2, '0' );
      const mm = String( date.getMonth() + 1 ).padStart( 2, '0' ); // Months are 0-indexed
      const yy = String( date.getFullYear() ); // Get last 2 digits

      return `${dd}-${mm}-${yy}`;
   }

   export function formatDateTime ( dateStr )
   {
      const date = new Date( dateStr );

      const dd = String( date.getDate() ).padStart( 2, '0' );
      const mm = String( date.getMonth() + 1 ).padStart( 2, '0' );
      const yy = String( date.getFullYear() );

      const hh = String( date.getHours() ).padStart( 2, '0' );
      const min = String( date.getMinutes() ).padStart( 2, '0' );
      const ss = String( date.getSeconds() ).padStart( 2, '0' );
console.log( `${dd}-${mm}-${yy}${hh}:${min}:${ss}`,'hmm:mm:ss')
      return `${dd}-${mm}-${yy} ${hh}:${min}:${ss}`;
   }

   export const convertTimestampToDate = ( date ) =>
   {
      if ( date )
         return ( new Date( date ).toLocaleDateString( "en-GB", { day: "2-digit", month: "2-digit", year: "numeric" } ) + " " + new Date( date ).toLocaleTimeString() )
      else
         return '-'
   }


export const getCurrentDate = () => {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yy = String(today.getFullYear()).slice(-2); // Get last 2 digits
  return `${dd}-${mm}-${yy}`;
};


