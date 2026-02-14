function ImgContainer(){



    return (<>

   

    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMyKBtEOOOSaeZRNqXLiA_nRL7LroNKwnCoQ&s" alt="Sunset rise"  />

    </>)

}



function Title(){



    return (<> <h2>Sunset rise with gold</h2></>)

}



function CardArticle(){



    return(<>

   

    <article>

    <Title/>

    <ImgContainer/>

    </article>

    </>)

}



function ExComponent(){



    return (<>

    <h1>Nested Component Card </h1>

    <CardArticle/>

    </>)

}



export  default ExComponent;