import { useContext } from "react"
import {InputsContext} from "./Context/FormInputContext"
export default function MyInputForForm(){
    const inputContext=useContext(InputsContext)

    return(
                <>
                <label>{inputContext.LabelTitle}</label>
                <input
                    placeholder="enter your age"
                    value={inputContext.value}
                    onChange={(e) => {
                        inputContext.handelChange(e.target.value)
                    }} />



                </>



    )
}