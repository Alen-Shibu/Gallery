import axios from "axios"
import { useEffect, useState } from "react";


const App = () => {
  const [image, setImage] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)
  const [limit, setLimit] = useState(()=>{
    return window.innerWidth<640?6:21
  })


  
  useEffect(()=>{
    getData();
  },[index,limit])



  async function getData(){
    setLoading(true)
    const picData = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=${limit}`)
    const usefulData = picData.data;
    setImage(usefulData)
    setLoading(false)
  }






let screen;

if(loading){
  screen = <h1 className="text-white  font-semibold absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">Loading...</h1>
}
else{
if(image.length>0){
  screen = image.map((elem,idx)=>{
    return <a target="_blank" key={idx} href={elem.url}>
    <div>
      <div className="overflow-hidden rounded-2xl h-36 w-36">
        <img loading="lazy" className="w-full h-full object-cover" src={elem.download_url} alt="Image" />
      </div>
      <h3 className="text-white text-center">{elem.author}</h3>
    </div>
    </a>
  })
}
}


  return (
    <div className=" bg-black py-4 px-6 h-screen overflow-auto">
      <div className="flex flex-wrap gap-8 justify-center min-h-[85%]">{screen}</div>
            <div className="flex gap-6 w-full items-center justify-center mt-10">
        <button onClick={()=>{
          if(index>1){
            setIndex(index-1)
          }
         }} className={`${index==1 ? "active:scale-110 opacity-50":"opacity-100"} px-4.5 py-3 bg-amber-400 hover:scale-110 rounded-xl transition-all duration-300`}>Prev</button>
        <h3 className="text-white font-semibold">Page {index}</h3>
        <button onClick={()=>{
          setIndex(index+1)
        }} className="active:scale-110 px-4.5 py-3 bg-amber-400 hover:scale-110 rounded-xl transition-all duration-300">Next</button>
      </div>
    </div>
    
  )
}

export default App
