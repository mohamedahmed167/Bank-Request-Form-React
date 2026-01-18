import "./FormStyle.css"
import { useState } from "react";
import Comp from "./MyCompontent"
import Over from "./OverFlow"
import { InputsContext } from "./Context/FormInputContext"
import { useContext } from "react";
import { UserContext } from "./Context/UserContext";
export default function MyForm() {
    const UserData = useContext(UserContext)
    const [errorMassage, SetErrorMassage] = useState(null)
    const [showModel, setShowModel] = useState(false)
    const [Inputs, setInputs] = useState({
        name: "",
        phoneNumber: "",
        age: "",
        isEmployee: false,
        SalaryRange: "",
    });
    function handelFormSubmit(e) {
        const { age, phoneNumber, name } = Inputs;
        e.preventDefault();
        if (age < 18 || age > 100) {
            console.log("age is not define")
            SetErrorMassage(`the age is not allowed`)
        } else if (phoneNumber.length > 12 || phoneNumber.length < 10) {
            SetErrorMassage("the phone number is not correct")
        }
        setShowModel(true)
    }
    function handelDivClick() {
        if (showModel) {
            setShowModel(false)
        }
    }
    const btnIsDisabled = Inputs.name == "" ||
        Inputs.age == "" ||
        Inputs.phoneNumber == ""
    function HandelAge(value) {
        setInputs({ ...Inputs, age: value })
    }
    function HandelName(value) {
        setInputs({ ...Inputs, name: value })
    }
    function HandelPhoneNumber(value) {
        setInputs({ ...Inputs, phoneNumber: value })
    }
    return (
        <div className="flex"
            onClick={handelDivClick}
        >
            <h2 style={{ color: "white" }} > hello{UserData.userName}  </h2>
            <form>
                <h1>Bank reqest</h1>
                <hr></hr>
                <InputsContext.Provider value={{
                    LabelTitle: "name",
                    value: Inputs.name,
                    handelChange: HandelName
                }} >
                    <Comp />
                </InputsContext.Provider>
                <InputsContext.Provider value={{
                    LabelTitle: "age",
                    value: Inputs.age,
                    handelChange: HandelAge,
                }} >
                    <Comp />
                </InputsContext.Provider>
                <InputsContext.Provider value={{
                    LabelTitle: "phone Number",
                    handelChange: HandelPhoneNumber,
                    value: Inputs.phoneNumber
                }}>
                    <Comp />
                </InputsContext.Provider>
                <label style={{ marginTop: "30px" }} >Are you employee?</label>
                <input type="checkbox"
                    value={Inputs}
                    onChange={(e) => {
                        setInputs({ ...Inputs, isEmployee: e.target.checked })
                    }}
                />
                <label >salary</label>
                <select value={Inputs.SalaryRange} onChange={(e) => {
                    setInputs({ ...Inputs, SalaryRange: e.target.value })
                }} >
                    <option>less than 500$</option>
                    <option>between 500$ and 1000$</option>
                </select>
                <button
                    className={btnIsDisabled ? "disabled" : ""}
                    onClick={handelFormSubmit}
                    disabled={btnIsDisabled}
                    id="Btn"
                    type="submit"
                >submit</button>
            </form>
            <Over errorMassage={errorMassage} isvisible={showModel} />
        </div>
    );
}