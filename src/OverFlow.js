import "./FormStyle.css"
export default function OverFlow({isvisible ,errorMassage=null } ){
    if(isvisible){
    return(
        <div id="Over" >
            <div id="Over-content">
                {/* <h1>the form has been submitted sucessse</h1> */}
                <h1  style={{color : errorMassage ?  "red" :"green" }}  >{errorMassage !==null ? errorMassage:"the form has been submitted sucessse" }</h1>
            </div>
        </div>
    );
}
else{
    return(<></>)
}
}