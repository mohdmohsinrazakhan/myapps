// import HeadingStyle from "./HeadingStyle";
const Heading = () =>{
    const Heading3 = {
        fontSize: '20px',
        color: 'blue',
        padding: '20px',
        backgroundColor: "#36c5c5",

    };
    return (
        <div>
            {/* <h1 style={{
                backgroundColor: "#331515",color: "white", padding: "10px"

            }} >This is your heading</h1>
            <h3> style={heading3}This is your sub heading</h3> */}

            <h1 className={Headingeading1}>This is your heading1</h1>
            <h1 className={Heading3}>This is your heading3</h1>
        </div>


    )


}
export default Heading