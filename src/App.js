import F from "./MyForm"
import "./App.css"
import { UserContext } from "./Context/UserContext"
function App(){
    return(
        <UserContext.Provider value={{
            userName:"@mohamed",
            name:"mohamed",
            email:"User@gmali.com"
            }} >
        <div  style={{margin:"250px"}} >
            <F></F>
        </div>
        </UserContext.Provider>
    );
}
export default App;