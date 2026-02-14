function ImgContainer(){



    return(

    <>

    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMyKBtEOOOSaeZRNqXLiA_nRL7LroNKwnCoQ&s" alt="Sunset rise"  />

    </>)

}



function Title(){



    const style = {



        heading: {



            color: "blue",

            fontSize: "30px",

            letterSpacing: "2px"

        }

    }



    return(<>

    {/* <h3 style={{color: "red" , fontSize:"20px" , fontWeight:"bold" , textTransform:"initial" }}>SunSet rise is a everything</h3> */}

    <h3 style={style.heading}>sunrise with sunset in everytime</h3>

    </>)

}



function CardArticle(){



    return(<>

    <Title/>

    <ImgContainer/>

    </>)

}



function CSSComponent(){



    return(<>

    <h1>Css in JSX</h1>

    <CardArticle/>

    </>)

}



export default CSSComponent;