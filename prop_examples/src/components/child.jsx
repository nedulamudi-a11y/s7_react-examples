export default function child(n,s,l){
    function changeFun() {
        var name = document.getElementById("idname").value;
         var name = document.getElementById("tb")[0].value;
          var name = document.getElementById("tb")[1].value;
          props.changeUser(name,salary,location)
    }
    return(
<div>
    Name:<input type="text" id="idname" />
    <br/>
    Salary:<input type="text" name="tb" />
    <br/>
    Location:<input type="text" name="tb" />
    <br/>
    <button onClick={changeFun}>Update User</button>
    <br/>
    {props.a} - {props.b}
</div>
    )
}
