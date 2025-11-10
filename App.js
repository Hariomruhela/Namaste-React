/** 
 * <div id="parent">
    <div id="child">
        <h1></h1>
        <h1></h1>
    </div> 
    <div id=" child2">
    <h1></H1>
    <h1></h1>
    </div>
</div> */ 
// const heading=React.createElement("h1",{id:"heading" },"Hello world From React");

const parent= React.createElement("div",{id:"parent"},[
    React.createElement("div",{id:"child"},[
    React.createElement("h1",{},"I am H1 Tags"),
    React.createElement("h1",{},"I am H1 Tags 2")]),
    React.createElement("div",{id:"child2"},
    [React.createElement("h1",{},"I am H1 Tags"),
    React.createElement("h1",{},"I am H1 Tags 2")])])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);