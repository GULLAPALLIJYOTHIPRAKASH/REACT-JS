const title = "sunrise with sunset in every day";

const imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMyKBtEOOOSaeZRNqXLiA_nRL7LroNKwnCoQ&s";



const SunList = [



    {id: "101" ,

    title : "sunrise with sunset in morning",

    firstname:"emma",

    lastname: "watson",

    imgUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMyKBtEOOOSaeZRNqXLiA_nRL7LroNKwnCoQ&s"},

    {id:"102",

        title : "sunrise with sunset in evening",

        firstname:"john",

        lastname: "harry",

    imgUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsNDIZl4h8HAFfDwq5QOprmWUf9b4bhlI_3A&s"},

    {id:"103",

        title : "sunrise with sunset in night",

        firstname:"davin",

        lastname: "john",

    imgUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnFD_nFngj4epCKhXOBZHfKrgwGYjdO60vEg&s"},



]



function ImgContainer(prop){



    return (<>

   

    <img src={prop.imgUrl} alt="sunrise" />

    </>)

}



function Title({firstname , lastname , title}){



    // console.log(props);



    return(<>

   

    <h3>{title}</h3>

    <p>firstname : {firstname || "alternate name"}</p>

    <p>lastname : {lastname || "alternate name"}</p>

    </>)

}





// props -> it is callled as properities , passing to component as props like obj type

// we can do obj destructing  with props

// we can any keep defualt props value also



function CardArticle({firstname , lastname ,title , imgUrl}){



    console.log(firstname);

    console.log(lastname);

   



    return (<>

   

    <Title title={title}lastname={lastname}  firstname={firstname} />

    <ImgContainer imgUrl={imgUrl} />

    </>)

}



// function CardArticle({firstname="defualt" , lastname}){



//     console.log(firstname);

//     console.log(lastname);

   



//     return (<>

   

//     <Title lastname={lastname}  firstname={firstname} />

//     <ImgContainer/>

//     </>)

// }



// function CardArticle(props){



//     console.log(props);

   



//     return (<>

   

//     <Title lastname={props.lastname}  firstname={props.firstname} />

//     <ImgContainer/>

//     </>)

// }



function PropsComponent(){



    return(<>

    <h1>Props</h1>

    {SunList.map((item , index) => {



        // const {firstname , lastname ,title , imgUrl} = item;



        return( <CardArticle  key={index} firstname={item.firstname} lastname={item.lastname} imgUrl={item.imgUrl} title={item.title}/>)





    })}

    </>)

}



export default PropsComponent;