export default function({name,
                                        p,
                                        k,
                                        children}){
    return(
        <>
<div style={{width:"450px", margin:" 0 auto 15px", padding:"15px 25px ", textAlign:"center",border:"2px solid teal", marginTop:"5px" }}>
     <h2 style={{margin:"0px auto"}}>{name}</h2>
        <h2>{p}</h2>
        <hr/>
        {k}
</div>
        </>
    );
}