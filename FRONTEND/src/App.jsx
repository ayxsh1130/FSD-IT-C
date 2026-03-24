import { useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState([])
  const[loader,setLoader]=useState(false)

  async function getServerData(){
    try{
      setLoader(true)
    // alert("suri is a femboy")
    const serverData=await fetch('http://localhost:4000/data')
    const jsondata = await serverData.json();
    setData(jsondata);
  }catch(e){
    console.log(e)
  }
  finally{
    setLoader(false)

  }
}

  return (
    <>
      <h2>Fetching data using node server</h2>
      {
        data
      }
      <button onClick= {getServerData}>Fetch Data</button>
      {loader?(<h2>Data loading n shit</h2>):("")}
      {JSON.stringify(data)}
    </>
  )
}

export default App
