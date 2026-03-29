import Link from 'next/link'; 
 
const NotFound = () => {
  return (
    <div>
      <h2>Not Found 404 </h2>
      <p>Could not find requested resource</p>
      <div className="mt-[10px] ml-[20px]"> 
          <Link href="/" className="bg-blue-700 p-2 text-white">Return Home</Link>
      </div>
    </div>
  )
}

// 
export default NotFound; 