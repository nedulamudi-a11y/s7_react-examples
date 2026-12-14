import {useState} from 'react'
import Child from './child';
export default function Parent() {

    const[name,setName]=useState("h1")
    const[salary,setSalary]=useState(0)
    const[location,setLocation]=useState("11")

    function Display(){
        return(
            <div>
                Name:{name};
                <br/>
                Salary:<i class="fa fa-rupee"></i> {Salary},
                <br/>
                Location:{Location}
                </div>
        )
    }
}