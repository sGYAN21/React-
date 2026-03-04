import ErrorMessage from "./components/ErrorMessage";
import FoodItems from "./components/FoodItems";
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";
function App() {




//  let textToShow = textStateArr[0];
//  let setTextState = textStateArr[1];

let [foodItems, setFoodItems]= useState([]);


  const onKeyDown = (event) => {
    if(event.key==="Enter"){
      let newFoodItem = event.target.value;
      event.target.value="";
      let newItems =[...foodItems,newFoodItem];
      setFoodItems(newItems);
    }
    console.log(event.target.value);
    setTextState(event.target.value) ;
  }

  return (
    // <React.Fragment>
    <Container>
      <h1 className="food-heading">Healthy Food</h1>
      <FoodInput handleKeyDown={onKeyDown}></FoodInput>
      <ErrorMessage items={foodItems}></ErrorMessage>
      {/* {foodItems.length===0 && <h3>I am still Hungry</h3>} */}
      <FoodItems items={foodItems}></FoodItems>

    </Container>
    // </React.Fragment>
  );
}
export default App;
