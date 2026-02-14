import { useCallback, useState } from "react";

import Title from "./Title";

import Button from "./Button";









function PuseCallback(){



    const [age , setAge] = useState(0);

    const [salary , setSalary] = useState(10);



    const handleAge =useCallback(() => {



        setAge(age + 1)

    },[age])



    const handleSalary  = useCallback(() => {



        setSalary(salary + 10)

    },[salary])



   

   



    return(<>

   

    <h1>useCallback & React.memo</h1>

    <Title text={"Increment age"} number={age} />

    <Button clickhandler={handleAge} text={"Increment age"}/>

    <Title text={"Increment salary"} number={salary} />

    <Button clickhandler={handleSalary} text={"Increment salary"}/>

    </>)

}



export default PuseCallback;