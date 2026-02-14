function EventComponent(){



    // const clickHandle = (e) => {



    //     console.log("I clicked me");

    //     // console.log(e.target);

    //     // console.log(e.type);

   

    // }



    const clickHandle = (e, firstname) => {



        console.log(`my name : ${firstname}`);

        console.log(e);

       

       

    }



    return(<>



    <h1>Event handleing</h1>

    {/* <button  id="btn" onClick={clickHandle}>click me</button> */}

    <button  id="btn" onClick={(e) =>{  clickHandle(e , "emma")} }>click me</button>

    </>)

}



export  default EventComponent;