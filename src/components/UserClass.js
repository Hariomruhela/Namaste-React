import React from "react"
class UserClass extends React.Component{
    constructor(props){
        super(props)
        this.state={
            count:0,
            count1:2
        }
    }
    render(){
        const{name}=this.props
        return(

        <div> <h1>Name : {name}</h1>
        <h1>count{this.state.count}</h1>
                <h1>count{this.state.count1}</h1>

        <h1>location:pachore</h1>
        <h1>contact:ssld</h1>

         </div>
        
    )}

}
export default UserClass