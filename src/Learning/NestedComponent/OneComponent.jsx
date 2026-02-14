function ImgContainer(){



    return (

        <>

        <h3>Img Containers</h3>

        </>

    )

}



// function PrintName(){



//     return <h3>React JS</h3>

// }



function PrintName(){



    return <ImgContainer/>

}







function OneComponent(){



    return (<>

    <h1>Nested Component</h1>

    <PrintName />

    <PrintName/>

    <PrintName/>



    </>)

}



export default OneComponent;