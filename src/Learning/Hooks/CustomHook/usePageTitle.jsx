import { useState } from "react"
 
function usePageTitleCount(val){
 
    const [count , setCount] = useState(val);
 
    const PlusCount = () => {
 
        setCount(count + 1);
    }
 
    const MinusCount = () => {
 
        setCount(count - 1);
    }
 
 
 
    return([count , MinusCount , PlusCount])
}
 
export default usePageTitleCount;