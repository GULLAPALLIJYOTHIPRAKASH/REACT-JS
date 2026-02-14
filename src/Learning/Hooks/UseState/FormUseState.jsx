import { useState } from "react";



function FormUseState(){



    const [firstName , setFirstName] = useState("");

    const[email , setEmail] = useState("");

    const[password , setPassword] = useState("");



    // const handleFirstname = (e) => {





    //     setFirstName(e.target.value);

       

    // }



    // const handleEmail = (e) => {



    //     setEmail(e.target.value);

    // }



    // const handlePassword = (e) => {



    //     setPassword(e.target.value);

    // }



    const handleSubmit = (e) => {



        e.preventDefault();

        const data = {

            firstName , email , password

        }



        console.log(data);

       

       

       

       

    }



    const handleInputs = (e, name ) => {



        console.log(e.target.value , name);



        if(name == "firstname"){



            setFirstName(e.target.value);

        }

        else if(name == "email" ){



            setEmail(e.target.value);

        }

        else if(name == "password"){



            setPassword(e.target.value);

        }

       

    }



    return(<>

   

    <h1>Form Handling</h1>

    <form>

        <div className="form-container">

            <input type="text" name="firstname" id="firstname" placeholder="your firstname" value={firstName} onChange={(e) => { return( handleInputs(e ,"firstname"))}} />

        </div>

        <div className="form-container">

            <input type="email" name="email" id="email"  placeholder="your emai" value={email} onChange={(e) => { return( handleInputs(e, "email"))}}/>

        </div>

        <div className="form-container">

            <input type="password" name="password" id="password" placeholder="your password" value={password} onChange={(e) => { return( handleInputs(e , "password"))}} />

        </div>

        <button type="submit" onClick={handleSubmit}>submit</button>

    </form>

    </>)

}



export default FormUseState;