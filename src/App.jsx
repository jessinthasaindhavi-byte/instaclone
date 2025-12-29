import Feed from "../Feed"
import Suggestions from "../Suggestions"
import Sidebar from "./Sidebar"


function App(){
  return(
    <>
    <div className="d-flex  vh-100">
<div className="W-20"> <Sidebar/></div>
<div className="w-50 "><Feed/></div>
<div className="W-30"><Suggestions/></div>


    </div>
    
    </>
  )
}
export default App