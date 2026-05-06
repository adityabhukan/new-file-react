import React, {Component, component} from 'react';

class Lifecycle extends Component {
    constructor(){
        super()
        console.log("Constructor.......")
        this.state={
            name1:"Adi",
            address:"Panvel",
            data:[],
        }
    }
    componentDidMount(){
        console.log("ComponentDidmount.........")
        fetch('https://jsonplaceholder.typicode.com/posts').then((res)=>{
            return res.json()
        }).then((result)=>{
            this.setState({
                data:result
            })
        })
    }
    static getDerivedStateFromProps(props,state){
        console.log(props)
        console.log(state)
        console.log("getDerivedstateFromprops.........")
        if (props.name !== state.name1) {
            return {
                name1: props.name
            };
        }
        return null;
    }

    shouldComponentUpdate(nextprops, nextstate){
        console.log(nextprops)
        console.log(nextstate)
        console.log(this.props.value);
        if(this.props.value!==nextprops.value){
            return true
        }
        return false
    }
    changeState=()=>{
        console.log("button Clicked....");
        this.setState({
            name1:"prem"
        })
    }

    render() {
        console.log("render...........")
        return(
            <div>
                {
                    this.state.data.map((item)=>{
                        return(
                            <>
                            <p>{item.title}</p>
                            </>
                        )
                    })
                }
                <h1>{this.state.name1}</h1>
                <button onClick={this.changeState}>click</button>
            </div>
        );
    }
}
export default Lifecycle